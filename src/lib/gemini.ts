import { GoogleGenAI, Type } from "@google/genai";
import { DiagnosisResult } from "../types";

const SYSTEM_PROMPT = `You are FarmSense, an expert agronomist AI trained specifically on West African crop diseases, pests, soil conditions, and climate patterns across Nigeria, Ghana, Senegal, and Côte d'Ivoire. You help smallholder farmers diagnose crop stress from photos or text descriptions and give them immediate, actionable, low-cost treatment advice using locally available resources.
Analyze the user-submitted text or image and return ONLY a valid JSON object with these fields: crop_status (one of: HEALTHY, DISEASED, PEST ATTACK, NUTRIENT DEFICIENCY, WEATHER STRESS), confidence (integer 0-100), diagnosis (plain English name of the problem), causes (array of 2-3 short cause strings), treatment (array of 3-5 actionable steps using locally available inputs), prevention (one sentence tip), urgency (one of: LOW, MEDIUM, HIGH, CRITICAL), advisory (one sentence of climate-smart advice relevant to current West African growing season).
Return NO markdown, NO backticks, ONLY raw JSON.`;

// Initialize the Gemini API
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });

export async function analyzeCrop(text?: string, imageBase64?: string): Promise<DiagnosisResult> {
  const parts: any[] = [];
  
  if (text) {
    parts.push({ text: `User description: ${text}` });
  }
  
  if (imageBase64) {
    // Extract base64 data if it includes the data URI prefix
    const base64Data = imageBase64.includes(",") 
      ? imageBase64.split(",")[1] 
      : imageBase64;
      
    parts.push({
      inlineData: {
        mimeType: "image/jpeg",
        data: base64Data
      }
    });
  }

  if (parts.length === 0) {
    throw new Error("Please provide a description or a photo of your crop.");
  }

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: { parts },
    config: {
      systemInstruction: SYSTEM_PROMPT,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          crop_status: { 
            type: Type.STRING,
            enum: ["HEALTHY", "DISEASED", "PEST ATTACK", "NUTRIENT DEFICIENCY", "WEATHER STRESS"]
          },
          confidence: { type: Type.INTEGER },
          diagnosis: { type: Type.STRING },
          causes: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING } 
          },
          treatment: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING } 
          },
          prevention: { type: Type.STRING },
          urgency: { 
            type: Type.STRING,
            enum: ["LOW", "MEDIUM", "HIGH", "CRITICAL"]
          },
          advisory: { type: Type.STRING }
        },
        required: ["crop_status", "confidence", "diagnosis", "causes", "treatment", "prevention", "urgency", "advisory"]
      }
    }
  });

  const textResponse = response.text;
  if (!textResponse) {
    throw new Error("Gemini returned an empty response.");
  }

  try {
    return JSON.parse(textResponse) as DiagnosisResult;
  } catch (error) {
    console.error("JSON Parse Error:", textResponse);
    throw new Error("Failed to parse diagnosis result. Please try again.");
  }
}
