import { useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import HomeScreen from "@/components/spark/HomeScreen";
import CuriositySubmission from "@/components/spark/CuriositySubmission";
import MatchingScreen from "@/components/spark/MatchingScreen";
import StarterKit from "@/components/spark/StarterKit";
import ContextView from "@/components/spark/ContextView";
import IntroMessage from "@/components/spark/IntroMessage";
import ResolutionTracker from "@/components/spark/ResolutionTracker";
import Heatmap from "@/components/spark/Heatmap";
import type { Match } from "@/components/spark/MatchingScreen";

type Screen = "home" | "submission" | "matching" | "starter" | "context" | "intro" | "tracker" | "heatmap";

const pageVariants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -12 },
};

const Index = () => {
  const [screen, setScreen] = useState<Screen>("home");
  const [curiosity, setCuriosity] = useState("");
  const [curiosityType, setCuriosityType] = useState("Idea");
  const [selectedMatch, setSelectedMatch] = useState<Match | null>(null);

  const handleSubmitCuriosity = useCallback((text: string, type: string) => {
    setCuriosity(text);
    setCuriosityType(type);
    setScreen("submission");
  }, []);

  const handleSelectMatch = useCallback((match: Match) => {
    setSelectedMatch(match);
    setScreen("starter");
  }, []);

  const resetFlow = useCallback(() => {
    setCuriosity("");
    setCuriosityType("Idea");
    setSelectedMatch(null);
    setScreen("home");
  }, []);

  return (
    <div className="min-h-screen">
      {/* Subtle top nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4">
        <button onClick={resetFlow} className="flex items-center gap-2 group">
          <div className="w-7 h-7 rounded-lg bg-primary/20 flex items-center justify-center">
            <span className="text-primary text-sm font-bold">S</span>
          </div>
          <span className="text-sm font-semibold text-foreground tracking-tight group-hover:text-primary transition-colors">
            Spark
          </span>
        </button>
        <span className="text-xs text-muted-foreground hidden sm:block">Curiosity-driven connections</span>
      </nav>

      <AnimatePresence mode="wait">
        <motion.div
          key={screen}
          variants={pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="pt-16"
        >
          {screen === "home" && (
            <HomeScreen onSubmit={handleSubmitCuriosity} />
          )}
          {screen === "submission" && (
            <CuriositySubmission
              curiosity={curiosity}
              type={curiosityType}
              onContinue={() => setScreen("matching")}
              onBack={() => setScreen("home")}
            />
          )}
          {screen === "matching" && (
            <MatchingScreen
              onSelectMatch={handleSelectMatch}
              onBack={() => setScreen("submission")}
            />
          )}
          {screen === "starter" && selectedMatch && (
            <StarterKit
              match={selectedMatch}
              curiosity={curiosity}
              onContinue={() => setScreen("context")}
              onBack={() => setScreen("matching")}
            />
          )}
          {screen === "context" && selectedMatch && (
            <ContextView
              match={selectedMatch}
              curiosity={curiosity}
              onContinue={() => setScreen("intro")}
              onBack={() => setScreen("starter")}
            />
          )}
          {screen === "intro" && selectedMatch && (
            <IntroMessage
              match={selectedMatch}
              curiosity={curiosity}
              onSend={() => setScreen("tracker")}
              onBack={() => setScreen("context")}
            />
          )}
          {screen === "tracker" && selectedMatch && (
            <ResolutionTracker
              match={selectedMatch}
              curiosity={curiosity}
              onViewHeatmap={() => setScreen("heatmap")}
              onNewCuriosity={resetFlow}
            />
          )}
          {screen === "heatmap" && (
            <Heatmap onNewCuriosity={resetFlow} />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default Index;
