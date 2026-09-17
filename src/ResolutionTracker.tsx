import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { Match } from "./MatchingScreen";

interface ResolutionTrackerProps {
  match: Match;
  curiosity: string;
  onViewHeatmap: () => void;
  onNewCuriosity: () => void;
}

const steps = [
  { label: "Logged", status: "done", time: "2 min ago" },
  { label: "Matched", status: "done", time: "1 min ago" },
  { label: "Connected", status: "done", time: "Just now" },
  { label: "Resolved", status: "pending", time: "" },
];

const ResolutionTracker = ({ match, curiosity, onViewHeatmap, onNewCuriosity }: ResolutionTrackerProps) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <h2 className="text-xl font-semibold text-foreground mb-2">Your curiosity journey</h2>
        <p className="text-sm text-muted-foreground mb-8">Track your learning progress</p>

        <div className="spark-card p-5 mb-6">
          <p className="text-sm text-foreground mb-2">"{curiosity.slice(0, 80)}{curiosity.length > 80 ? "..." : ""}"</p>
          <div className="flex gap-2">
            <span className="spark-chip spark-chip-active text-xs">In progress</span>
            <span className="spark-chip text-xs">with {match.name}</span>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative pl-6 mb-8">
          <div className="absolute left-[5px] top-2 bottom-2 w-px bg-border" />
          {steps.map((step, i) => (
            <motion.div
              key={step.label}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.15 }}
              className="relative flex items-start gap-4 mb-6 last:mb-0"
            >
              <div className={`absolute -left-6 top-1 ${step.status === "done" ? "spark-timeline-dot" : "spark-timeline-dot-inactive"}`} />
              <div>
                <p className={`text-sm font-medium ${step.status === "done" ? "text-foreground" : "text-muted-foreground"}`}>
                  {step.label}
                </p>
                {step.time && (
                  <p className="text-xs text-muted-foreground">{step.time}</p>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Outcome options */}
        <div className="spark-card p-5 mb-6">
          <h3 className="text-sm font-medium text-foreground mb-3">When resolved, how did it go?</h3>
          <div className="flex flex-wrap gap-2">
            {["Learned something new", "Solved the problem", "Needs follow-up"].map((outcome) => (
              <button key={outcome} className="spark-chip hover:bg-accent/80 text-xs transition-colors">
                {outcome}
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onNewCuriosity}
            className="flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-medium text-sm
              hover:shadow-[0_0_30px_-5px_hsl(245_58%_58%_/_0.4)] transition-all duration-300"
          >
            New curiosity
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onViewHeatmap}
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-muted text-muted-foreground hover:text-foreground text-sm transition-colors"
          >
            Org insights
            <ArrowRight className="w-3.5 h-3.5" />
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};

export default ResolutionTracker;
