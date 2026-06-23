"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface Scenario {
  id: string;
  title: string;
  icon: string;
  bgGradient: string;
  situation: string;
  visualAlt: string;
  seeText: string;
  arOverlay: {
    term: string;
    translation: string;
    ipa: string;
    usage: string;
    prompt: string;
  };
  reviewCard: {
    phrase: string;
    recallInterval: string;
  };
}

const scenarios: Scenario[] = [
  {
    id: "cafe",
    title: "Café Ordering",
    icon: "☕",
    bgGradient: "from-amber-950/20 to-neutral-900",
    situation: "You walk into a café in Rome and look at the pastry display to order your morning breakfast.",
    visualAlt: "Italian café scene with cornetto",
    seeText: "Looking at: Cornetto al cioccolato",
    arOverlay: {
      term: "Il cornetto al cioccolato",
      translation: "Chocolate croissant",
      ipa: "/korˈnet.to al tʃok.koˈla.to/",
      usage: "Vorrei un cornetto al cioccolato e un caffè, per favore.",
      prompt: "Tap to hear pronunciation or practice ordering aloud.",
    },
    reviewCard: {
      phrase: "Vorrei un cornetto... (I would like a croissant...)",
      recallInterval: "Next review: 8 hours",
    },
  },
  {
    id: "train",
    title: "Train Navigation",
    icon: "🚄",
    bgGradient: "from-blue-950/20 to-neutral-900",
    situation: "You stand in Tokyo's Shinjuku station trying to locate the correct platform indicator board.",
    visualAlt: "Tokyo train station signs",
    seeText: "Looking at: のりば (Platform)",
    arOverlay: {
      term: "のりば (Noriba)",
      translation: "Train platform / Boarding point",
      ipa: "/no.ɾi.ba/",
      usage: "新幹線のりばはどこですか？ (Where is the Shinkansen platform?)",
      prompt: "Interactive arrow points toward Platform 4.",
    },
    reviewCard: {
      phrase: "のりば (Boarding point / Platform)",
      recallInterval: "Next review: 24 hours",
    },
  },
  {
    id: "grocery",
    title: "Grocery Shopping",
    icon: "🛒",
    bgGradient: "from-emerald-950/20 to-neutral-900",
    situation: "You browse the fresh produce aisle in Paris and look at a carton of fresh milk.",
    visualAlt: "Parisian market shelf",
    seeText: "Looking at: Lait entier",
    arOverlay: {
      term: "Le lait entier",
      translation: "Whole milk",
      ipa: "/lə lɛ ɑ̃.tje/",
      usage: "Où se trouve le lait entier, s'il vous plaît?",
      prompt: "Related vocabulary surfaced: crème, beurre.",
    },
    reviewCard: {
      phrase: "Le lait entier (Whole milk)",
      recallInterval: "Next review: 2 days",
    },
  },
  {
    id: "social",
    title: "Casual Conversation",
    icon: "💬",
    bgGradient: "from-violet-950/20 to-neutral-900",
    situation: "A local greets you at a social event in Madrid and asks about your weekend plans.",
    visualAlt: "Social gathering in Madrid",
    seeText: "Listening: ¿Qué tal tu fin de semana?",
    arOverlay: {
      term: "¿Qué tal tu fin de semana?",
      translation: "How was your weekend?",
      ipa: "/ke tal tu ˈfin de seˈma.na/",
      usage: "Fue genial, gracias. ¿Y el tuyo? (It was great, thanks. And yours?)",
      prompt: "Conversation starter prompts generated in HUD.",
    },
    reviewCard: {
      phrase: "Fue genial, gracias. (It was great, thanks.)",
      recallInterval: "Next review: 12 hours",
    },
  },
];

export default function ScenarioTabs() {
  const [activeId, setActiveId] = useState("cafe");
  const activeScenario = scenarios.find((s) => s.id === activeId) || scenarios[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mt-12">
      {/* Tabs list */}
      <div className="lg:col-span-4 flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible gap-3 pb-4 lg:pb-0 scrollbar-none">
        {scenarios.map((s) => {
          const isActive = s.id === activeId;
          return (
            <button
              key={s.id}
              onClick={() => setActiveId(s.id)}
              className={`flex items-center gap-4 text-left px-5 py-4 rounded-xl transition-all duration-300 min-w-[200px] lg:min-w-0 ${
                isActive
                  ? "glass-panel-elevated shadow-lg translate-x-1 border-accent-cyan/30"
                  : "glass-panel hover:bg-white/5 border-transparent"
              }`}
            >
              <span className="text-2xl">{s.icon}</span>
              <div>
                <h4
                  className={`text-sm font-semibold transition-colors ${
                    isActive ? "text-accent-cyan" : "text-text-primary"
                  }`}
                >
                  {s.title}
                </h4>
                <p className="text-xs text-text-secondary truncate max-w-[150px] lg:max-w-[220px]">
                  {s.situation}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Simulated XR Interface */}
      <div className="lg:col-span-8 flex flex-col justify-between rounded-2xl glass-panel relative overflow-hidden min-h-[460px] p-6 md:p-8 border border-white/10 shadow-2xl">
        {/* Glow effect behind */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${activeScenario.bgGradient} opacity-40 transition-all duration-500 pointer-events-none`}
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={activeScenario.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className="h-full flex flex-col justify-between gap-6 relative z-10"
          >
            {/* Header / Situation */}
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] uppercase font-bold tracking-wider bg-accent-cyan/15 text-accent-cyan border border-accent-cyan/20">
                  Concept Simulation
                </span>
                <span className="text-xs text-text-secondary">
                  {activeScenario.situation} (Illustrative interface example)
                </span>
              </div>
              <h3 className="text-xl font-bold font-display text-text-primary">
                {activeScenario.title}
              </h3>
            </div>

            {/* XR HUD Container (The main simulated view) */}
            <div className="flex-1 border border-white/5 rounded-xl bg-black/40 overflow-hidden relative min-h-[220px] flex flex-col justify-between p-4 md:p-6 backdrop-blur-sm">
              {/* Corner Visor brackets to show HUD styling */}
              <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-accent-cyan/40" />
              <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-accent-cyan/40" />
              <div className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-accent-cyan/40" />
              <div className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-accent-cyan/40" />

              {/* Spatial Word Anchor Indicator */}
              <div className="flex items-center gap-2 self-start bg-white/5 border border-white/10 px-3 py-1.5 rounded-full text-xs text-text-secondary">
                <div className="w-2 h-2 rounded-full bg-accent-cyan animate-pulse" />
                {activeScenario.seeText}
              </div>

              {/* Spatial AI Translation Card floating in HUD */}
              <div className="my-4 md:my-6 self-center max-w-sm w-full glass-panel-elevated rounded-xl p-4 border border-accent-cyan/30 shadow-lg relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-accent-cyan via-accent-indigo to-transparent" />
                <div className="flex items-start justify-between mb-1">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-accent-cyan">
                    Lenzigo HUD Overlay
                  </span>
                  <span className="text-[10px] text-text-secondary">AI Contextual Match</span>
                </div>
                <h4 className="text-lg font-bold font-display text-text-primary">
                  {activeScenario.arOverlay.term}
                </h4>
                <p className="text-xs text-accent-indigo font-mono mb-2">
                  {activeScenario.arOverlay.ipa}
                </p>
                <div className="h-[1px] bg-white/5 my-2" />
                <p className="text-sm font-medium text-accent-cyan mb-1.5">
                  &ldquo;{activeScenario.arOverlay.translation}&rdquo;
                </p>
                <p className="text-xs text-text-secondary italic">
                  Usage: &ldquo;{activeScenario.arOverlay.usage}&rdquo;
                </p>
              </div>

              {/* Micro instructions at the bottom of HUD */}
              <div className="text-[10px] text-text-secondary text-center">
                {activeScenario.arOverlay.prompt}
              </div>
            </div>

            {/* Post-session Memory Loop Card */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-accent-indigo/10 border border-accent-indigo/20 text-accent-indigo">
                  🧠
                </div>
                <div>
                  <h5 className="text-xs font-semibold text-text-primary">
                    Spaced Repetition System (SRS) Card Added
                  </h5>
                  <p className="text-[11px] text-text-secondary">
                    {activeScenario.reviewCard.phrase}
                  </p>
                </div>
              </div>
              <div className="text-[10px] font-mono text-accent-indigo border border-accent-indigo/30 bg-accent-indigo/5 px-2.5 py-1 rounded-full self-start md:self-auto">
                {activeScenario.reviewCard.recallInterval}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
