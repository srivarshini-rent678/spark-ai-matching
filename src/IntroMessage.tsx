import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Pencil, Bookmark, Sparkles } from "lucide-react";
import type { Match } from "./MatchingScreen";

interface IntroMessageProps {
  match: Match;
  curiosity: string;
  onSend: () => void;
  onBack: () => void;
}

const IntroMessage = ({ match, curiosity, onSend, onBack }: IntroMessageProps) => {
  const defaultMessage = `Hi ${match.name},\n\nI've been exploring some questions around frontend architecture — specifically around ${curiosity.slice(0, 60).toLowerCase()}${curiosity.length > 60 ? "..." : ""}.\n\nI noticed you worked on something similar in ${match.team}, and Spark suggested we might have a great conversation. Would you have 15 minutes this week to chat?\n\nLooking forward to learning from your experience!`;

  const [message, setMessage] = useState(defaultMessage);
  const [editing, setEditing] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSend = () => {
    setSent(true);
    setTimeout(onSend, 1500);
  };

  if (sent) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[80vh] px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
            className="w-16 h-16 rounded-full bg-accent flex items-center justify-center mx-auto mb-6"
          >
            <Sparkles className="w-7 h-7 text-primary" />
          </motion.div>
          <h2 className="text-2xl font-semibold text-foreground mb-2">Message sent!</h2>
          <p className="text-muted-foreground text-sm">
            {match.name} will receive your intro with shared context.
          </p>
        </motion.div>
      </div>
    );
  }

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

        <div className="flex items-center gap-2 mb-2">
          <Send className="w-4 h-4 text-primary" />
          <h2 className="text-lg font-semibold text-foreground">Intro message</h2>
        </div>
        <p className="text-sm text-muted-foreground mb-6">AI-drafted — feel free to make it yours.</p>

        <div className="spark-card p-5 mb-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">To:</span>
              <span className="text-sm text-foreground font-medium">{match.name}</span>
              <span className="text-xs text-muted-foreground">· {match.team}</span>
            </div>
            <button
              onClick={() => setEditing(!editing)}
              className="text-xs text-primary flex items-center gap-1 hover:text-primary/80 transition-colors"
            >
              <Pencil className="w-3 h-3" />
              {editing ? "Done" : "Edit"}
            </button>
          </div>

          {editing ? (
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full bg-muted/30 text-foreground text-sm leading-relaxed resize-none focus:outline-none p-3 rounded-lg min-h-[200px] border border-border focus:border-primary/30 transition-colors"
            />
          ) : (
            <div className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
              {message}
            </div>
          )}

          <div className="mt-4 pt-4 border-t border-border">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Sparkles className="w-3 h-3 text-primary/60" />
              AI-generated draft · You can always edit before sending
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleSend}
            className="flex-1 flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-primary text-primary-foreground font-medium
              hover:shadow-[0_0_30px_-5px_hsl(245_58%_58%_/_0.4)] transition-all duration-300"
          >
            <Send className="w-4 h-4" />
            Send
          </motion.button>
          <button className="px-4 py-3.5 rounded-xl bg-muted text-muted-foreground hover:text-foreground transition-colors">
            <Bookmark className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default IntroMessage;
