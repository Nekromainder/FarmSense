import { useState, ChangeEvent } from "react";
import { MessageSquare, Camera, Upload, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface InputTabsProps {
  onTextChange: (text: string) => void;
  onImageChange: (base64: string | null) => void;
  textValue: string;
  imageValue: string | null;
}

export default function InputTabs({ onTextChange, onImageChange, textValue, imageValue }: InputTabsProps) {
  const [activeTab, setActiveTab] = useState<'text' | 'photo'>('text');

  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onImageChange(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto glass-card rounded-3xl overflow-hidden">
      <div className="flex border-b border-gray-100">
        <button
          onClick={() => setActiveTab('text')}
          className={`flex-1 py-4 flex items-center justify-center gap-2 text-sm font-bold transition-colors ${activeTab === 'text' ? 'bg-farm-green text-white' : 'hover:bg-gray-50 text-gray-500'}`}
        >
          <MessageSquare className="w-4 h-4" />
          📝 Describe Problem
        </button>
        <button
          onClick={() => setActiveTab('photo')}
          className={`flex-1 py-4 flex items-center justify-center gap-2 text-sm font-bold transition-colors ${activeTab === 'photo' ? 'bg-farm-green text-white' : 'hover:bg-gray-50 text-gray-500'}`}
        >
          <Camera className="w-4 h-4" />
          📷 Upload Photo
        </button>
      </div>

      <div className="p-6">
        <AnimatePresence mode="wait">
          {activeTab === 'text' ? (
            <motion.div
              key="text"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
            >
              <textarea
                value={textValue}
                onChange={(e) => onTextChange(e.target.value)}
                placeholder="e.g. My maize leaves are turning yellow from the edges and curling inward..."
                className="w-full min-h-[160px] p-4 bg-gray-50 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-farm-green focus:border-transparent outline-none transition-all resize-none text-gray-800"
              />
            </motion.div>
          ) : (
            <motion.div
              key="photo"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="space-y-4"
            >
              {imageValue ? (
                <div className="relative aspect-video rounded-2xl overflow-hidden bg-gray-100 border border-gray-200">
                  <img src={imageValue} alt="Crop preview" className="w-full h-full object-cover" />
                  <button 
                    onClick={() => onImageChange(null)}
                    className="absolute top-2 right-2 p-1 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              ) : (
                <label className="flex flex-col items-center justify-center w-full h-[160px] border-2 border-dashed border-gray-300 rounded-2xl cursor-pointer hover:bg-gray-50 hover:border-farm-green transition-all group">
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <Upload className="w-8 h-8 text-gray-400 group-hover:text-farm-green mb-2" />
                    <p className="text-sm text-gray-500 group-hover:text-farm-green font-medium">Click or drag to upload crop photo</p>
                  </div>
                  <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                </label>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
