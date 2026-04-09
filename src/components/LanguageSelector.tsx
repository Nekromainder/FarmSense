import { Globe } from "lucide-react";
import { Language } from "../types";

interface LanguageSelectorProps {
  selected: Language;
  onChange: (lang: Language) => void;
}

const LANGUAGES: Language[] = ['English', 'Yoruba', 'Hausa', 'Pidgin'];

export default function LanguageSelector({ selected, onChange }: LanguageSelectorProps) {
  return (
    <div className="flex items-center gap-2 bg-white/50 px-3 py-2 rounded-full border border-white/20">
      <Globe className="w-4 h-4 text-gray-500" />
      <select 
        value={selected}
        onChange={(e) => onChange(e.target.value as Language)}
        className="bg-transparent text-sm font-medium focus:outline-none cursor-pointer"
      >
        {LANGUAGES.map(lang => (
          <option key={lang} value={lang}>
            {lang} {lang !== 'English' && '(Coming Soon)'}
          </option>
        ))}
      </select>
    </div>
  );
}
