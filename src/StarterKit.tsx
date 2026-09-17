import { useState } from "react";
import { motion } from "framer-motion";
import { Copy, Check, MessageSquare, ArrowRight } from "lucide-react";
import type { Match } from "./MatchingScreen";

interface StarterKitProps {
  match: Match;
  curiosity: string;
  onContinue: () => void;
  onBack: () => void;
}

const StarterKit = ({ match, curiosity, onContinue, onBack }: StarterKitProps) => {
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const questions = [
    {
      text: `What approach did you take when you faced ${match.reason.includes("scaling") ? "the scaling challenge" : "a similar problem"}?`,
      why: "Directly addresses their past experience",
    },
    {
      text: "What would you do differently if you had to solve it again?",
      why: "Opens up reflection and deeper learning",
    },
    {
      text: "Are there any resources or tools that made a big difference?",
      why: "Practical takeaways you can apply immediately",
    },
  ];

  const icebreaker = `I noticed you worked on something similar in ${match.team} — I'd love to hear how you approached it.`;

  const copyToClipboard = (text: string, idx: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 2000);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-xl"
      >
        <button onClick={onBack} className="text-muted-foreground hover:text-foreground text-sm mb-6 transition-colors">
          ← Back
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-sm font-medium text-accent-foreground">
            {match.avatar}
          </div>
          <div>
            <h2 className="text-lg font-semibold text-foreground">Conversation with {match.name}</h2>
            <p className="text-xs text-muted-foreground">Your starter kit for a great conversation</p>
          </div>
        </div>

        <div className="space-y-4">
          {/* Why this person */}
          <div className="spark-card p-5">
            <h3 className="text-sm font-medium text-foreground mb-2 flex items-center gap-2">
              <MessageSquare className="w-3.5 h-3.5 text-primary" />
              Why {match.name}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{match.reason}</p>
          </div>

          {/* Smart questions */}
          <div className="spark-card p-5">
            <h3 className="text-sm font-medium text-foreground mb-4">Suggested questions</h3>
            <div className="space-y-3">
              {questions.map((q, i) => (
                <div
                  key={i}
                  className="group flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
                  onClick={() => copyToClipboard(q.text, i)}
                >
                  <div className="flex-1">
                    <p className="text-sm text-foreground">{q.text}</p>
                    <p className="text-xs text-muted-foreground mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      {q.why}
                    </p>
                  </div>
                  <div className="shrink-0 mt-0.5">
                    {copiedIdx === i ? (
                      <Check className="w-4 h-4 text-[var(--spark-success)]" />
                    ) : (
                      <Copy className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Icebreaker */}
          <div className="spark-card-elevated p-5 border-primary/10">
            <h3 className="text-sm font-medium text-foreground mb-2">✨ Icebreaker</h3>
            <p className="text-sm text-muted-foreground italic">"{icebreaker}"</p>
            <button
              onClick={() => copyToClipboard(icebreaker, 99)}
              className="mt-3 text-xs text-primary hover:text-primary/80 transition-colors flex items-center gap-1"
            >
              {copiedIdx === 99 ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
              {copiedIdx === 99 ? "Copied!" : "Copy to clipboard"}
            </button>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onContinue}
            className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-primary text-primary-foreground font-medium
              hover:shadow-[0_0_30px_-5px_hsl(245_58%_58%_/_0.4)] transition-all duration-300"
          >
            View shared context
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};

export default StarterKit;
