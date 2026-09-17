import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

interface HeatmapProps {
  onNewCuriosity: () => void;
}

const teams = [
  { name: "Engineering", asking: 12, helping: 8, silent: 3 },
  { name: "Design", asking: 6, helping: 11, silent: 2 },
  { name: "Product", asking: 9, helping: 5, silent: 4 },
  { name: "Data", asking: 7, helping: 9, silent: 1 },
  { name: "Marketing", asking: 3, helping: 4, silent: 8 },
  { name: "Operations", asking: 2, helping: 6, silent: 5 },
];

const getColor = (type: "asking" | "helping" | "silent", intensity: number) => {
  const max = 12;
  const opacity = 0.2 + (intensity / max) * 0.8;
  if (type === "asking") return `hsl(245 58% 58% / ${opacity})`;
  if (type === "helping") return `hsl(180 40% 45% / ${opacity})`;
  return `hsl(220 10% 30% / ${opacity})`;
};

const Heatmap = ({ onNewCuriosity }: HeatmapProps) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl"
      >
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-4 h-4 text-primary" />
          <h2 className="text-xl font-semibold text-foreground">Curiosity across teams</h2>
        </div>
        <p className="text-sm text-muted-foreground mb-8">A snapshot of how curiosity flows in your organization</p>

        {/* Legend */}
        <div className="flex items-center gap-6 mb-6">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-sm" style={{ background: "hsl(245 58% 58% / 0.7)" }} />
            <span className="text-xs text-muted-foreground">Asking</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-sm" style={{ background: "hsl(180 40% 45% / 0.7)" }} />
            <span className="text-xs text-muted-foreground">Helping</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-sm" style={{ background: "hsl(220 10% 30% / 0.7)" }} />
            <span className="text-xs text-muted-foreground">Silent</span>
          </div>
        </div>

        {/* Heatmap grid */}
        <div className="spark-card p-6 mb-8">
          <div className="grid gap-3">
            {teams.map((team, i) => (
              <motion.div
                key={team.name}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                className="flex items-center gap-4"
              >
                <span className="text-sm text-muted-foreground w-24 shrink-0">{team.name}</span>
                <div className="flex gap-1.5 flex-1">
                  {(["asking", "helping", "silent"] as const).map((type) => (
                    <div
                      key={type}
                      className="h-8 rounded-md flex-1 transition-all duration-300 hover:scale-105 cursor-default"
                      style={{ background: getColor(type, team[type]) }}
                      title={`${type}: ${team[type]} people`}
                    />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="text-center">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onNewCuriosity}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-primary text-primary-foreground font-medium
              hover:shadow-[0_0_30px_-5px_hsl(245_58%_58%_/_0.4)] transition-all duration-300"
          >
            <Sparkles className="w-4 h-4" />
            Start a new curiosity
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};

export default Heatmap;
