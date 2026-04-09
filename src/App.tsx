/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sprout, Loader2, AlertCircle, Leaf } from "lucide-react";
import { analyzeCrop } from "./lib/gemini";
import { DiagnosisResult, Language } from "./types";
import DiagnosisCard from "./components/DiagnosisCard";
import LanguageSelector from "./components/LanguageSelector";
import InputTabs from "./components/InputTabs";

const EXAMPLES = [
  { label: "Yellow maize leaves", text: "My maize leaves are turning yellow from the edges and curling inward. It's been very dry lately." },
  { label: "Black spots on tomato", text: "There are small black spots with yellow halos on my tomato leaves. Some lower leaves are falling off." },
  { label: "Wilting cassava", text: "My cassava plants are wilting even though I've been watering them. The stems look a bit discolored." }
];

export default function App() {
  const [text, setText] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const [language, setLanguage] = useState<Language>("English");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DiagnosisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    if (!text && !image) {
      setError("Please describe your crop problem or upload a photo.");
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const diagnosis = await analyzeCrop(text, image || undefined);
      setResult(diagnosis);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleExampleClick = (exampleText: string) => {
    setText(exampleText);
    setImage(null);
    setError(null);
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="pt-12 pb-8 px-4 text-center">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="inline-flex items-center justify-center w-16 h-16 bg-farm-green text-white rounded-2xl mb-6 shadow-lg rotate-3"
        >
          <Sprout className="w-10 h-10" />
        </motion.div>
        <h1 className="text-5xl font-serif font-bold text-farm-green mb-2 tracking-tight">FarmSense</h1>
        <p className="text-lg text-farm-earth font-medium max-w-md mx-auto leading-relaxed">
          Describe or photo your crop. Get expert advice instantly.
        </p>
      </header>

      <main className="px-4 max-w-4xl mx-auto space-y-8">
        {/* Controls Row */}
        <div className="flex justify-center">
          <LanguageSelector selected={language} onChange={setLanguage} />
        </div>

        {/* Input Section */}
        <div className="space-y-6">
          <InputTabs 
            textValue={text} 
            imageValue={image} 
            onTextChange={setText} 
            onImageChange={setImage} 
          />

          {/* Examples */}
          {!result && !loading && (
            <div className="flex flex-wrap justify-center gap-2">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest w-full text-center mb-1">Try an example</span>
              {EXAMPLES.map((ex) => (
                <button
                  key={ex.label}
                  onClick={() => handleExampleClick(ex.text)}
                  className="px-4 py-2 bg-white/50 hover:bg-white border border-gray-200 rounded-full text-sm font-medium text-gray-600 transition-all hover:shadow-sm"
                >
                  {ex.label}
                </button>
              ))}
            </div>
          )}

          {/* Action Button */}
          <div className="flex justify-center">
            <button
              onClick={handleAnalyze}
              disabled={loading}
              className="group relative px-12 py-4 bg-farm-green text-white rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all disabled:opacity-50 disabled:translate-y-0 disabled:shadow-lg overflow-hidden"
            >
              <AnimatePresence mode="wait">
                {loading ? (
                  <motion.div 
                    key="loading"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-3"
                  >
                    <Loader2 className="w-6 h-6 animate-spin" />
                    Diagnosing...
                  </motion.div>
                ) : (
                  <motion.div 
                    key="idle"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2"
                  >
                    Get Diagnosis
                    <Leaf className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>

        {/* Error State */}
        <AnimatePresence>
          {error && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-red-50 border border-red-100 p-4 rounded-2xl flex items-center gap-3 text-red-700"
            >
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <p className="text-sm font-medium">{error}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Result Section */}
        <AnimatePresence>
          {result && <DiagnosisCard result={result} />}
        </AnimatePresence>
      </main>

      {/* Footer Decoration */}
      <footer className="mt-20 py-12 text-center opacity-30">
        <div className="flex justify-center gap-8">
          <Sprout className="w-8 h-8 text-farm-green" />
          <Sprout className="w-8 h-8 text-farm-green" />
          <Sprout className="w-8 h-8 text-farm-green" />
        </div>
        <p className="mt-4 text-xs font-bold uppercase tracking-[0.2em]">Empowering West African Farmers</p>
      </footer>
    </div>
  );
}
