import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";

interface Match {
  id: number;
  name: string;
  team: string;
  reason: string;
  relevance: number;
  avatar: string;
}

const mockMatches: Match[] = [
  {
    id: 1,
    name: "Maya Chen",
    team: "Platform Engineering",
    reason: "Solved a similar architecture scaling problem 3 months ago using event-driven patterns",
    relevance: 92,
    avatar: "MC",
  },
  {
    id: 2,
    name: "Alex Rivera",
    team: "Design Systems",
    reason: "Built the component library that addressed performance bottlenecks in rendering",
    relevance: 85,
    avatar: "AR",
  },
  {
    id: 3,
    name: "Jordan Lee",
    team: "Data Platform",
    reason: "Recently explored state management strategies for complex data flows",
    relevance: 78,
    avatar: "JL",
  },
];

interface MatchingScreenProps {
  onSelectMatch: (match: Match) => void;
  onBack: () => void;
}

const MatchingScreen = ({ onSelectMatch, onBack }: MatchingScreenProps) => {
  const [searching, setSearching] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setSearching(false), 2200);
    return () => clearTimeout(timer);
  }, []);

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

        {searching ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center gap-6 py-20"
          >
            <div className="relative">
              <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center">
                <Sparkles className="w-7 h-7 text-primary" />
              </div>
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-primary/30"
                animate={{ scale: [1, 1.8, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-primary/20"
                animate={{ scale: [1, 2.2, 1], opacity: [0.3, 0, 0.3] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
              />
            </div>
            <div className="text-center">
              <p className="text-foreground font-medium mb-1">Finding your matches</p>
              <p className="text-sm text-muted-foreground">Analyzing curiosity patterns across teams...</p>
            </div>
          </motion.div>
        ) : (
          <>
            <div className="text-center mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-2">
                We found <span className="spark-text-gradient">3 matches</span>
              </h2>
              <p className="text-muted-foreground text-sm">People who can help with your curiosity</p>
            </div>

            <div className="space-y-4">
              {mockMatches.map((match, i) => (
                <motion.div
                  key={match.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.15, duration: 0.4 }}
                >
                  <button
                    onClick={() => onSelectMatch(match)}
                    className="w-full spark-card p-5 hover:spark-glow transition-all duration-300 hover:border-primary/20 text-left group"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-11 h-11 rounded-full bg-accent flex items-center justify-center text-sm font-medium text-accent-foreground shrink-0">
                        {match.avatar}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3 mb-1">
                          <span className="font-medium text-foreground">{match.name}</span>
                          <span className="text-xs text-muted-foreground">{match.team}</span>
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed">{match.reason}</p>
                        <div className="mt-3 flex items-center gap-3">
                          <div className="flex-1 h-1 rounded-full bg-muted max-w-[120px]">
                            <div
                              className="h-full rounded-full bg-primary/70"
                              style={{ width: `${match.relevance}%` }}
                            />
                          </div>
                          <span className="text-xs text-muted-foreground">Relevance</span>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity mt-1" />
                    </div>
                  </button>
                </motion.div>
              ))}
            </div>
          </>
        )}
      </motion.div>
    </div>
  );
};

export type { Match };
export default MatchingScreen;
