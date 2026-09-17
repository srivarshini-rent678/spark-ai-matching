import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

interface HomeScreenProps {
  onSubmit: (curiosity: string, type: string) => void;
}

const types = ["Skill", "Problem", "Idea"];

const HomeScreen = ({ onSubmit }: HomeScreenProps) => {
  const [text, setText] = useState("");
  const [selectedType, setSelectedType] = useState<string | null>(null);

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-2xl text-center"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/50 border border-border mb-8"
        >
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-sm text-muted-foreground">Curiosity-driven connections</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight mb-4 leading-[1.1]"
          style={{ color: "var(--spark-text-primary)" }}
        >
          What are you curious
          <br />
          <span className="spark-text-gradient">about right now?</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="text-muted-foreground text-lg mb-10 max-w-md mx-auto"
        >
          Share what's on your mind. We'll connect you with someone who can help.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="space-y-5"
        >
          <div className="spark-card spark-input-glow transition-all duration-300 p-1">
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="I'm trying to figure out how to..."
              className="w-full bg-transparent text-foreground placeholder:text-muted-foreground/50 resize-none focus:outline-none p-4 text-lg min-h-[120px] rounded-lg"
              rows={3}
            />
          </div>

          <div className="flex items-center justify-center gap-3">
            {types.map((type) => (
              <button
                key={type}
                onClick={() => setSelectedType(selectedType === type ? null : type)}
                className={`spark-chip ${selectedType === type ? "spark-chip-active" : "hover:bg-muted/80"}`}
              >
                {type}
              </button>
            ))}
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => text.trim() && onSubmit(text, selectedType || "Idea")}
            disabled={!text.trim()}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-primary text-primary-foreground font-medium text-base
              disabled:opacity-30 disabled:cursor-not-allowed
              hover:shadow-[0_0_30px_-5px_hsl(245_58%_58%_/_0.4)] transition-all duration-300"
          >
            <Sparkles className="w-4 h-4" />
            Spark a connection
          </motion.button>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default HomeScreen;
