import { motion } from "motion/react";
import { 
  CheckCircle2, 
  AlertTriangle, 
  Search, 
  CloudRain, 
  ShieldCheck, 
  Info,
  AlertCircle
} from "lucide-react";
import { DiagnosisResult } from "../types";

interface DiagnosisCardProps {
  result: DiagnosisResult;
}

export default function DiagnosisCard({ result }: DiagnosisCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "HEALTHY": return "bg-green-100 text-green-800 border-green-200";
      case "DISEASED":
      case "PEST ATTACK":
      case "CRITICAL": return "bg-red-100 text-red-800 border-red-200";
      default: return "bg-yellow-100 text-yellow-800 border-yellow-200";
    }
  };

  const getUrgencyIcon = (urgency: string) => {
    switch (urgency) {
      case "CRITICAL": return <AlertCircle className="w-5 h-5 text-red-600" />;
      case "HIGH": return <AlertTriangle className="w-5 h-5 text-orange-600" />;
      default: return <Info className="w-5 h-5 text-blue-600" />;
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-2xl mx-auto mt-8 glass-card rounded-3xl overflow-hidden"
    >
      {/* Header Section */}
      <div className={`p-6 border-b ${getStatusColor(result.crop_status)}`}>
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-bold uppercase tracking-wider opacity-70">
            Crop Status
          </span>
          <div className="flex items-center gap-2 bg-white/50 px-3 py-1 rounded-full">
            {getUrgencyIcon(result.urgency)}
            <span className="text-xs font-bold">{result.urgency} URGENCY</span>
          </div>
        </div>
        <h2 className="text-3xl font-serif font-bold mb-1">{result.diagnosis}</h2>
        <div className="flex items-center gap-2 mt-2">
          <div className="flex-1 h-2 bg-black/10 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${result.confidence}%` }}
              className="h-full bg-current"
            />
          </div>
          <span className="text-xs font-bold">{result.confidence}% Confidence</span>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Causes & Treatment Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          <section>
            <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-gray-500 mb-3">
              <Search className="w-4 h-4" /> Probable Causes
            </h3>
            <ul className="space-y-2">
              {result.causes.map((cause, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                  <span className="mt-1 text-farm-earth">•</span>
                  {cause}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-gray-500 mb-3">
              <CheckCircle2 className="w-4 h-4" /> Recommended Treatment
            </h3>
            <ul className="space-y-2">
              {result.treatment.map((step, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                  <span className="flex-shrink-0 w-5 h-5 bg-farm-green/10 text-farm-green rounded-full flex items-center justify-center text-[10px] font-bold mt-0.5">
                    {i + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Prevention Box */}
        <div className="bg-green-50 border border-green-100 p-4 rounded-2xl flex gap-3">
          <ShieldCheck className="w-6 h-6 text-green-600 flex-shrink-0" />
          <div>
            <h4 className="text-sm font-bold text-green-800 mb-1">Prevention Tip</h4>
            <p className="text-sm text-green-700 leading-relaxed">{result.prevention}</p>
          </div>
        </div>

        {/* Advisory Box */}
        <div className="bg-blue-50 border border-blue-100 p-4 rounded-2xl flex gap-3">
          <CloudRain className="w-6 h-6 text-blue-600 flex-shrink-0" />
          <div>
            <h4 className="text-sm font-bold text-blue-800 mb-1">Climate-Smart Advisory</h4>
            <p className="text-sm text-blue-700 leading-relaxed">{result.advisory}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
