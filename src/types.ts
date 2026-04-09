export interface DiagnosisResult {
  crop_status: "HEALTHY" | "DISEASED" | "PEST ATTACK" | "NUTRIENT DEFICIENCY" | "WEATHER STRESS";
  confidence: number;
  diagnosis: string;
  causes: string[];
  treatment: string[];
  prevention: string;
  urgency: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  advisory: string;
}

export type Language = 'English' | 'Yoruba' | 'Hausa' | 'Pidgin';
