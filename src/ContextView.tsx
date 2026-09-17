import { motion } from "framer-motion";
import { ArrowRight, Users } from "lucide-react";
import type { Match } from "./MatchingScreen";

interface ContextViewProps {
  match: Match;
  curiosity: string;
  onContinue: () => void;
  onBack: () => void;
}

const ContextView = ({ match, curiosity, onContinue, onBack }: ContextViewProps) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl"
      >
        <button onClick={onBack} className="text-muted-foreground hover:text-foreground text-sm mb-6 transition-colors">
          ← Back
        </button>

        <div className="flex items-center gap-2 mb-6">
          <Users className="w-4 h-4 text-primary" />
          <h2 className="text-lg font-semibold text-foreground">Shared context</h2>
        </div>
        <p className="text-sm text-muted-foreground mb-8">Both of you will see this — no awkward intros needed.</p>

        <div className="grid md:grid-cols-2 gap-4 mb-8">
          {/* Your side */}
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="spark-card p-5"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-xs font-medium text-primary">
                You
              </div>
              <span className="text-sm font-medium text-foreground">Your curiosity</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-3">"{curiosity}"</p>
            <div className="flex gap-2">
              <span className="spark-chip spark-chip-active text-xs">Problem</span>
              <span className="spark-chip text-xs">Frontend</span>
            </div>
          </motion.div>

          {/* Their side */}
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="spark-card p-5"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-xs font-medium text-accent-foreground">
                {match.avatar}
              </div>
              <span className="text-sm font-medium text-foreground">{match.name}'s relevance</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-3">{match.reason}</p>
            <div className="flex gap-2">
              <span className="spark-chip text-xs">{match.team}</span>
              <span className="spark-chip text-xs">Experienced</span>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="spark-card-elevated p-4 text-center border-primary/10 mb-6"
        >
          <p className="text-xs text-muted-foreground">
            This context is shared between both parties to make the conversation feel natural from the start.
          </p>
        </motion.div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onContinue}
          className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-primary text-primary-foreground font-medium
            hover:shadow-[0_0_30px_-5px_hsl(245_58%_58%_/_0.4)] transition-all duration-300"
        >
          Draft intro message
          <ArrowRight className="w-4 h-4" />
        </motion.button>
      </motion.div>
    </div>
  );
};

export default ContextView;
