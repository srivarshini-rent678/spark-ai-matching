import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Brain, ArrowRight, Pencil, X } from "lucide-react";

interface CuriositySubmissionProps {
  curiosity: string;
  type: string;
  onContinue: () => void;
  onBack: () => void;
}

const mockAnalysis = {
  intent: "Problem",
  primaryDomain: "Frontend Architecture",
  adjacentDomains: ["State Management", "Performance", "Design Systems"],
  suggestions: ["React rendering patterns", "Component composition", "Data flow optimization"],
};

const CuriositySubmission = ({ curiosity, type, onContinue, onBack }: CuriositySubmissionProps) => {
  const [analyzing, setAnalyzing] = useState(true);
  const [depth, setDepth] = useState(50);
  const [chips, setChips] = useState<string[]>([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnalyzing(false);
      setChips(mockAnalysis.suggestions);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  const removeChip = (chip: string) => setChips(chips.filter((c) => c !== chip));

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-xl"
      >
        <button onClick={onBack} className="text-muted-foreground hover:text-foreground text-sm mb-6 transition-colors">
          ← Back
        </button>

        <div className="spark-card p-6 mb-6">
          <p className="text-foreground text-lg leading-relaxed">"{curiosity}"</p>
          <span className="inline-block mt-3 spark-chip spark-chip-active text-xs">{type}</span>
        </div>

        {analyzing ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="spark-card p-8 flex flex-col items-center gap-4"
          >
            <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center animate-glow-pulse">
              <Brain className="w-5 h-5 text-primary" />
            </div>
            <p className="text-muted-foreground text-sm">Understanding your curiosity...</p>
            <div className="w-48 h-1 rounded-full bg-muted overflow-hidden">
              <motion.div
                className="h-full bg-primary rounded-full"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.8, ease: "easeInOut" }}
              />
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-4"
          >
            <div className="spark-card p-5">
              <div className="flex items-center gap-2 mb-4">
                <Brain className="w-4 h-4 text-primary" />
                <h3 className="text-sm font-medium text-foreground">AI Analysis</h3>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Detected intent</span>
                  <span className="spark-chip spark-chip-active text-xs">{mockAnalysis.intent}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Primary domain</span>
                  <span className="text-sm text-foreground">{mockAnalysis.primaryDomain}</span>
                </div>
                <div>
                  <span className="text-sm text-muted-foreground block mb-2">Adjacent domains</span>
                  <div className="flex flex-wrap gap-2">
                    {mockAnalysis.adjacentDomains.map((d) => (
                      <span key={d} className="spark-chip text-xs">{d}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="spark-card p-5">
              <h3 className="text-sm font-medium text-foreground mb-3 flex items-center gap-2">
                <Pencil className="w-3.5 h-3.5 text-primary" />
                Suggested topics
                <span className="text-xs text-muted-foreground font-normal">· editable</span>
              </h3>
              <div className="flex flex-wrap gap-2">
                {chips.map((chip) => (
                  <span key={chip} className="spark-chip spark-chip-active text-xs flex items-center gap-1.5 group">
                    {chip}
                    <X
                      className="w-3 h-3 opacity-0 group-hover:opacity-100 cursor-pointer transition-opacity"
                      onClick={() => removeChip(chip)}
                    />
                  </span>
                ))}
              </div>
            </div>

            <div className="spark-card p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-muted-foreground">Quick help</span>
                <span className="text-sm text-muted-foreground">Deep discussion</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={depth}
                onChange={(e) => setDepth(parseInt(e.target.value))}
                className="w-full h-1.5 rounded-full appearance-none bg-muted cursor-pointer
                  [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4
                  [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:shadow-[0_0_10px_hsl(245_58%_58%_/_0.4)]"
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onContinue}
              className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-primary text-primary-foreground font-medium
                hover:shadow-[0_0_30px_-5px_hsl(245_58%_58%_/_0.4)] transition-all duration-300"
            >
              Find matches
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default CuriositySubmission;
