"use client";

import React from "react";
import dynamic from "next/dynamic";
import Navbar from "../components/Navbar";
import SectionWrapper from "../components/SectionWrapper";
import ScenarioTabs from "../components/ScenarioTabs";

// Dynamically load the 3D Canvas component to prevent SSR issues and load fallback if needed
const Hero3D = dynamic(() => import("../components/Hero3D"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[350px] md:h-[450px] bg-card-dark/20 rounded-2xl flex items-center justify-center border border-white/5 animate-pulse">
      <div className="text-sm text-text-secondary font-mono">Initializing 3D Spatial HUD...</div>
    </div>
  ),
});

export default function Home() {
  return (
    <div className="bg-bg-dark text-text-primary min-h-screen selection:bg-accent-cyan/30 selection:text-text-primary font-sans">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 px-6 overflow-hidden">
        {/* Ambient atmospheric glows */}
        <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-accent-cyan/5 blur-[120px] pointer-events-none" />
        <div className="absolute top-1/3 right-1/4 translate-x-1/2 translate-y-1/2 w-[400px] h-[400px] rounded-full bg-accent-indigo/5 blur-[150px] pointer-events-none" />

        {/* Decorative Grid Line System */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          {/* Left Text Column */}
          <div className="lg:col-span-7 flex flex-col items-start gap-6 text-left">
            {/* Tagline Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent-cyan/10 border border-accent-cyan/20 text-xs font-semibold text-accent-cyan tracking-wide">
              <span>Android XR Language Learning Concept</span>
              <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan animate-pulse" />
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] font-display text-text-primary">
              Learn languages in the{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-accent-cyan via-accent-indigo to-text-primary">
                real world
              </span>{" "}
              with Android XR.
            </h1>

            <p className="text-base md:text-lg text-text-secondary max-w-xl leading-relaxed">
              Lenzigo is an Android XR concept for contextual language learning through smart glasses. It helps users understand, practice, and remember useful vocabulary in the real-world situations where they actually need it.
            </p>

            <div className="text-xs text-text-secondary border-l-2 border-accent-indigo/40 pl-3 py-0.5">
              Initially designed for travelers, expats, and immersion learners navigating foreign-language environments.
            </div>

            {/* Badges system */}
            <div className="flex flex-wrap gap-2.5 mt-2">
              <span className="px-3 py-1 rounded-lg bg-card-dark text-[11px] font-mono text-text-secondary border border-white/5">
                ✦ Contextual Language Learning
              </span>
              <span className="px-3 py-1 rounded-lg bg-card-dark text-[11px] font-mono text-text-secondary border border-white/5">
                ✦ Memory Reinforcement
              </span>
              <span className="px-3 py-1 rounded-lg bg-card-dark text-[11px] font-mono text-text-secondary border border-white/5">
                ✦ Designed for Project Aura
              </span>
            </div>

            {/* CTA Actions */}
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mt-4">
              <a
                href="#roadmap"
                className="px-6 py-3 text-center text-sm font-semibold rounded-full bg-accent-cyan text-bg-dark hover:bg-accent-cyan/90 shadow-lg shadow-accent-cyan/25 transition-all duration-300 transform hover:-translate-y-0.5"
              >
                Explore Concept Roadmap
              </a>
              <a
                href="#how-it-works"
                className="px-6 py-3 text-center text-sm font-semibold rounded-full border border-white/10 hover:border-white/20 hover:bg-white/5 transition-all duration-300"
              >
                How Lenzigo Works
              </a>
            </div>
          </div>

          {/* Right 3D Visual Column */}
          <div className="lg:col-span-5 w-full flex items-center justify-center">
            <div className="w-full max-w-md aspect-square relative">
              {/* Subtle backglow */}
              <div className="absolute inset-0 bg-accent-cyan/10 rounded-full blur-[80px] pointer-events-none scale-75 animate-pulse" />
              <Hero3D />
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Problem Section */}
      <SectionWrapper id="concept" className="border-t border-white/5">
        <div className="text-center max-w-3xl mx-auto flex flex-col items-center gap-4">
          <span className="text-xs uppercase font-bold tracking-widest text-accent-indigo">
            The Immersion Gap
          </span>
          <h2 className="text-3xl md:text-4xl font-bold font-display text-text-primary">
            Why classroom apps fail in real-world situations.
          </h2>
          <p className="text-text-secondary text-base md:text-lg leading-relaxed">
            Traditional vocabulary apps train your brain in abstraction. You memorize cards on a flat screen at home, but when you are confronted with a real sign, a rapid café exchange, or visual directions, that knowledge is locked behind high retrieval friction.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          <div className="p-6 rounded-2xl glass-panel relative overflow-hidden group hover:-translate-y-1 transition-all duration-300 hover:border-accent-cyan/20">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-accent-cyan/10 text-accent-cyan mb-4 font-mono font-bold">
              01
            </div>
            <h3 className="text-lg font-semibold mb-2 font-display text-text-primary">
              Learning is Abstract
            </h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              Memorizing isolated flashcards leaves out visual cues, spatial memories, and the emotional resonance of real encounters.
            </p>
          </div>

          <div className="p-6 rounded-2xl glass-panel relative overflow-hidden group hover:-translate-y-1 transition-all duration-300 hover:border-accent-indigo/20">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-accent-indigo/10 text-accent-indigo mb-4 font-mono font-bold">
              02
            </div>
            <h3 className="text-lg font-semibold mb-2 font-display text-text-primary">
              Missed Learning Moments
            </h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              Every day, you pass hundreds of foreign-language tags, grocery labels, and menu items without an active feedback loop.
            </p>
          </div>

          <div className="p-6 rounded-2xl glass-panel relative overflow-hidden group hover:-translate-y-1 transition-all duration-300 hover:border-white/20">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-white/5 text-text-secondary mb-4 font-mono font-bold">
              03
            </div>
            <h3 className="text-lg font-semibold mb-2 font-display text-text-primary">
              Mobile Interaction Friction
            </h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              Stopping to unlock your phone, open a translator app, and type queries breaks immersion and interrupts social flow.
            </p>
          </div>
        </div>
      </SectionWrapper>

      {/* Section 3: Why XR / Why Now */}
      <SectionWrapper id="why-xr" className="bg-gradient-to-b from-transparent to-card-dark/20 border-y border-white/5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 flex flex-col gap-6">
            <span className="text-xs uppercase font-bold tracking-widest text-accent-cyan">
              Why XR Changes the Experience
            </span>
            <h2 className="text-3xl md:text-4xl font-bold font-display text-text-primary">
              Heads-up, contextual integration.
            </h2>
            <p className="text-text-secondary text-base leading-relaxed">
              Android XR creates a promising platform for real-world, heads-up learning experiences. Lenzigo is designed to explore how contextual language assistance can fit that interaction model.
            </p>
            <div className="h-[1px] bg-white/5 w-full my-2" />
            <div>
              <h4 className="text-sm font-semibold text-text-primary mb-1">
                Why Now?
              </h4>
              <p className="text-xs text-text-secondary">
                Android XR makes it newly realistic to explore language learning as a heads-up, context-aware experience instead of a purely phone-based workflow.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="p-6 rounded-xl border border-white/5 bg-black/40 flex flex-col gap-3">
              <h3 className="text-sm font-bold text-accent-indigo uppercase tracking-wider">
                Why NOT Phone-First?
              </h3>
              <ul className="text-sm text-text-secondary flex flex-col gap-2.5 list-disc list-inside">
                <li>Requires holding up a device</li>
                <li>Breaks natural visual exploration</li>
                <li>Fails to trigger contextual recall loops</li>
                <li>Keeps you disconnected from surroundings</li>
              </ul>
            </div>

            <div className="p-6 rounded-xl border border-accent-cyan/20 bg-accent-cyan/5 flex flex-col gap-3">
              <h3 className="text-sm font-bold text-accent-cyan uppercase tracking-wider">
                Why XR Changes Language
              </h3>
              <ul className="text-sm text-text-secondary flex flex-col gap-2.5 list-disc list-inside">
                <li>Makes language support available without reaching for a phone</li>
                <li>Connects words to the physical places and objects around the user</li>
                <li>Reinforces memory through repeated real-world encounters</li>
              </ul>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Section 4: How Lenzigo Works */}
      <SectionWrapper id="how-it-works">
        <div className="text-center max-w-3xl mx-auto flex flex-col items-center gap-4 mb-16">
          <span className="text-xs uppercase font-bold tracking-widest text-accent-cyan">
            Product Flow
          </span>
          <h2 className="text-3xl md:text-4xl font-bold font-display text-text-primary">
            The Contextual Learning Loop
          </h2>
          <p className="text-text-secondary text-base leading-relaxed">
            Lenzigo is designed around a simple contextual learning loop that can turn real-world moments into lightweight language practice.
          </p>
        </div>

        {/* 4 horizontal step cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
          {/* Connecting line on desktop */}
          <div className="hidden md:block absolute top-1/2 left-8 right-8 h-[1px] bg-white/5 -z-10" />

          {[
            {
              step: "01",
              title: "See",
              desc: "Look naturally at a sign, food ingredient, or travel schedule through your XR glasses.",
              accent: "text-accent-cyan border-accent-cyan/20 bg-accent-cyan/5",
            },
            {
              step: "02",
              title: "Understand",
              desc: "Lightweight HUD overlays reveal translation, pronunciation notes, and common usage phrases.",
              accent: "text-accent-indigo border-accent-indigo/20 bg-accent-indigo/5",
            },
            {
              step: "03",
              title: "Practice",
              desc: "Complete a micro-prompt or practice the phrase aloud with lightweight pronunciation feedback.",
              accent: "text-accent-cyan border-accent-cyan/20 bg-accent-cyan/5",
            },
            {
              step: "04",
              title: "Remember",
              desc: "Visual encounters are logged as personalized flashcards, scheduled automatically for spaced review.",
              accent: "text-accent-indigo border-accent-indigo/20 bg-accent-indigo/5",
            },
          ].map((s, idx) => (
            <div
              key={idx}
              className="p-6 rounded-xl glass-panel relative flex flex-col items-start gap-4 transition-all duration-300 hover:scale-[1.02] hover:border-accent-cyan/25"
            >
              <span className={`px-2.5 py-1 rounded-full text-xs font-mono font-bold border ${s.accent}`}>
                Step {s.step}
              </span>
              <h3 className="text-lg font-bold font-display text-text-primary">{s.title}</h3>
              <p className="text-xs text-text-secondary leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* Section 4b: Design Principles (New Strategic Section) */}
      <SectionWrapper id="design-principles" className="border-t border-white/5">
        <div className="text-center max-w-3xl mx-auto flex flex-col items-center gap-4 mb-16">
          <span className="text-xs uppercase font-bold tracking-widest text-accent-indigo">
            UX Foundation
          </span>
          <h2 className="text-3xl font-bold font-display text-text-primary">
            Design Principles
          </h2>
          <p className="text-text-secondary text-base leading-relaxed">
            Lenzigo is designed around four key interaction principles for mixed reality readability, comfort, and low visual clutter. The experience is built to prioritize minimal distraction and respectful real-world interaction design.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: "Low Cognitive Load",
              desc: "Information only appears when highly relevant to prevent visual fatigue, blockages, and screen clutter in daily environments."
            },
            {
              title: "Context Before Complexity",
              desc: "Surfaces instant vocabulary matches and quick phonetic tags before diving into advanced grammatical structures."
            },
            {
              title: "Hands-Free Usefulness",
              desc: "Allows language acquisition to fit seamlessly into travel routines without forcing physical device interaction."
            },
            {
              title: "Spaced Reinforcement",
              desc: "Transforms simple visual encounters into structured review reminders without active user organization."
            }
          ].map((p, idx) => (
            <div key={idx} className="p-6 rounded-xl border border-white/5 bg-card-dark/40 hover:border-accent-indigo/20 transition-colors duration-300">
              <h3 className="text-base font-bold font-display text-text-primary mb-2">
                {p.title}
              </h3>
              <p className="text-xs text-text-secondary leading-relaxed">
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* Section 5: Why Project Aura */}
      <SectionWrapper id="why-project-aura" className="border-t border-white/5 bg-gradient-to-b from-card-dark/10 to-transparent">
        <div className="glass-panel rounded-2xl p-8 md:p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-accent-cyan/5 blur-[100px] pointer-events-none" />

          <div className="max-w-3xl flex flex-col gap-6 relative z-10">
            <span className="text-xs uppercase font-bold tracking-widest text-accent-cyan">
              Why Project Aura
            </span>
            <h2 className="text-3xl font-bold font-display text-text-primary">
              Why Project Aura?
            </h2>
            <p className="text-text-secondary text-base leading-relaxed">
              Project Aura is a compelling fit for Lenzigo because it supports the kind of lightweight, real-world, heads-up interaction this product depends on.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6">
              <div>
                <h4 className="text-sm font-semibold text-accent-cyan mb-1.5">
                  ✓ Hands-Free Context Assistance
                </h4>
                <p className="text-xs text-text-secondary">
                  Always-available language support embedded directly in your physical environment without pulling you away from social circles.
                </p>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-accent-cyan mb-1.5">
                  ✓ Real-World Visual Overlays
                </h4>
                <p className="text-xs text-text-secondary">
                  High-contrast text and interactive UI elements projected naturally onto surrounding surfaces and objects.
                </p>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-accent-indigo mb-1.5">
                  ✓ Lower Friction
                </h4>
                <p className="text-xs text-text-secondary">
                  Heads-up visual interaction replaces the constant lock-unlock cycles of typical phone-first language learning apps.
                </p>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-accent-indigo mb-1.5">
                  ✓ Spatial Interface Testing
                </h4>
                <p className="text-xs text-text-secondary">
                  Supports early testing of readability, timing, and contextual interaction patterns on XR glasses.
                </p>
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Section 6: Example Use Cases */}
      <SectionWrapper id="use-cases" className="border-t border-white/5">
        <div className="text-center max-w-3xl mx-auto flex flex-col items-center gap-4 mb-6">
          <span className="text-xs uppercase font-bold tracking-widest text-accent-indigo">
            Experience Showcase
          </span>
          <h2 className="text-3xl md:text-4xl font-bold font-display text-text-primary">
            Lenzigo in the Wild
          </h2>
          <p className="text-text-secondary text-base leading-relaxed">
            See how the Lenzigo interface assists you in standard travel and immersion scenarios.
          </p>
        </div>

        <ScenarioTabs />
      </SectionWrapper>

      {/* Section 7: MVP Scope & Product Architecture */}
      <SectionWrapper id="mvp" className="border-t border-white/5 bg-gradient-to-b from-transparent to-card-dark/20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 flex flex-col gap-4">
            <span className="text-xs uppercase font-bold tracking-widest text-accent-cyan">
              Product Scope
            </span>
            <h2 className="text-3xl font-bold font-display text-text-primary">
              MVP Architecture
            </h2>
            <p className="text-text-secondary text-sm leading-relaxed">
              We believe in highly scoped execution. Lenzigo does not attempt to solve all translation problems, focusing instead on rapid visual acquisition, pronunciation feedback, and spaced memory triggers.
            </p>
            <div className="text-[11px] text-text-secondary bg-white/5 p-3 rounded-lg border border-white/5">
              ℹ <strong>Note:</strong> Lenzigo is currently being developed as an early-stage product concept and interface prototype.
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="p-6 rounded-xl border border-white/5 glass-panel relative">
              <div className="absolute top-0 left-6 w-12 h-[2px] bg-accent-cyan" />
              <h3 className="text-base font-bold text-text-primary mb-4">
                In Scope (MVP v1)
              </h3>
              <ul className="text-xs text-text-secondary flex flex-col gap-3">
                <li className="flex items-start gap-2">
                  <span className="text-accent-cyan font-bold">✓</span>
                  <span>Context-aware vocabulary prompts for common real-world situations</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent-cyan font-bold">✓</span>
                  <span>Lightweight XR overlay patterns for quick comprehension</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent-cyan font-bold">✓</span>
                  <span>Pronunciation and phrase practice for selected scenarios</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent-cyan font-bold">✓</span>
                  <span>Review cards generated from useful user encounters</span>
                </li>
              </ul>
            </div>

            <div className="p-6 rounded-xl border border-white/5 glass-panel relative">
              <div className="absolute top-0 left-6 w-12 h-[2px] bg-accent-indigo" />
              <h3 className="text-base font-bold text-text-primary mb-4">
                Out of Scope (Future)
              </h3>
              <ul className="text-xs text-text-secondary flex flex-col gap-3">
                <li className="flex items-start gap-2">
                  <span className="text-accent-indigo font-bold">✗</span>
                  <span>Real-time long paragraph document translation</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent-indigo font-bold">✗</span>
                  <span>Open-ended AI conversations without context anchors</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent-indigo font-bold">✗</span>
                  <span>Multiplayer gamified worlds or mixed reality VR environments</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent-indigo font-bold">✗</span>
                  <span>Deep generative audio or machine speech overlay</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Section 7b: Why early hardware access matters (New Strategic Section) */}
      <SectionWrapper id="hardware-rationale" className="border-t border-white/5">
        <div className="glass-panel-elevated rounded-2xl p-8 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-accent-cyan via-accent-indigo to-transparent" />
          <div className="max-w-4xl flex flex-col gap-4">
            <span className="text-xs uppercase font-bold tracking-widest text-accent-cyan">
              Hardware Rationale
            </span>
            <h2 className="text-2xl font-bold font-display text-text-primary">
              Why early hardware access matters
            </h2>
            <p className="text-sm text-text-secondary leading-relaxed">
              Evaluating a spatial learning interface requires testing on physical devices. Early access to Project Aura would help validate text readability, overlay density, interaction timing, and cognitive load in real usage conditions that flat-screen mockups cannot fully reproduce.
            </p>
          </div>
        </div>
      </SectionWrapper>

      {/* Section 8: Six-Month Roadmap */}
      <SectionWrapper id="roadmap" className="border-t border-white/5">
        <div className="text-center max-w-3xl mx-auto flex flex-col items-center gap-4 mb-16">
          <span className="text-xs uppercase font-bold tracking-widest text-accent-indigo">
            Execution Timeline
          </span>
          <h2 className="text-3xl md:text-4xl font-bold font-display text-text-primary">
            6-Month Execution Plan
          </h2>
          <p className="text-text-secondary text-base leading-relaxed">
            Our six-month roadmap toward a pilot-ready Android XR concept prototype.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative max-w-4xl mx-auto pl-6 md:pl-0">
          {/* Vertical center bar on desktop */}
          <div className="absolute top-0 bottom-0 left-6 md:left-1/2 w-[1px] bg-white/10 -translate-x-1/2" />

          {/* Month 1 (Left Column on Desktop) */}
          <div className="relative grid grid-cols-1 md:grid-cols-2 gap-0 items-center mb-12 md:mb-16">
            <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full border-4 border-bg-dark bg-accent-cyan shadow shadow-accent-cyan/50 z-10" />
            <div className="ml-12 md:ml-0 md:mr-12">
              <div className="p-6 rounded-xl glass-panel relative transition-all duration-300 hover:border-accent-cyan/20">
                <span className="text-xs font-mono font-bold text-accent-cyan">Month 1</span>
                <h3 className="text-lg font-bold font-display text-text-primary mt-1 mb-3">
                  Product UX Foundations
                </h3>
                <ul className="text-xs text-text-secondary flex flex-col gap-2 list-disc list-inside">
                  <li>Finalize target scenarios & vocabulary schemas</li>
                  <li>Design basic spatial card grids & visual typography pairing</li>
                  <li>Prototype basic interactions and mock context models</li>
                </ul>
              </div>
            </div>
            <div className="hidden md:block" />
          </div>

          {/* Month 2 (Right Column on Desktop) */}
          <div className="relative grid grid-cols-1 md:grid-cols-2 gap-0 items-center mb-12 md:mb-16">
            <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full border-4 border-bg-dark bg-accent-cyan shadow shadow-accent-cyan/50 z-10" />
            <div className="hidden md:block" />
            <div className="ml-12">
              <div className="p-6 rounded-xl glass-panel relative transition-all duration-300 hover:border-accent-cyan/20">
                <span className="text-xs font-mono font-bold text-accent-cyan">Month 2</span>
                <h3 className="text-lg font-bold font-display text-text-primary mt-1 mb-3">
                  Concept Architecture
                </h3>
                <ul className="text-xs text-text-secondary flex flex-col gap-2 list-disc list-inside">
                  <li>Build concept website and interaction mockups</li>
                  <li>Define initial data model for vocabulary and review loops</li>
                  <li>Map Android XR prototype requirements</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Month 3 (Left Column on Desktop) */}
          <div className="relative grid grid-cols-1 md:grid-cols-2 gap-0 items-center mb-12 md:mb-16">
            <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full border-4 border-bg-dark bg-accent-cyan shadow shadow-accent-cyan/50 z-10" />
            <div className="ml-12 md:ml-0 md:mr-12">
              <div className="p-6 rounded-xl glass-panel relative transition-all duration-300 hover:border-accent-cyan/20">
                <span className="text-xs font-mono font-bold text-accent-cyan">Month 3</span>
                <h3 className="text-lg font-bold font-display text-text-primary mt-1 mb-3">
                  Spatial Interaction Prototypes
                </h3>
                <ul className="text-xs text-text-secondary flex flex-col gap-2 list-disc list-inside">
                  <li>Develop prototype spatial overlay components</li>
                  <li>Verify high-contrast readability under varying lighting</li>
                  <li>Integrate microphone controls for language speech checks</li>
                </ul>
              </div>
            </div>
            <div className="hidden md:block" />
          </div>

          {/* Month 4 (Right Column on Desktop) */}
          <div className="relative grid grid-cols-1 md:grid-cols-2 gap-0 items-center mb-12 md:mb-16">
            <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full border-4 border-bg-dark bg-accent-cyan shadow shadow-accent-cyan/50 z-10" />
            <div className="hidden md:block" />
            <div className="ml-12">
              <div className="p-6 rounded-xl glass-panel relative transition-all duration-300 hover:border-accent-cyan/20">
                <span className="text-xs font-mono font-bold text-accent-cyan">Month 4</span>
                <h3 className="text-lg font-bold font-display text-text-primary mt-1 mb-3">
                  Memory System Integration
                </h3>
                <ul className="text-xs text-text-secondary flex flex-col gap-2 list-disc list-inside">
                  <li>Build the review loop and spaced repetition logic</li>
                  <li>Connect contextual encounters to saved vocabulary log</li>
                  <li>Refine phrase suggestion flows</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Month 5 (Left Column on Desktop) */}
          <div className="relative grid grid-cols-1 md:grid-cols-2 gap-0 items-center mb-12 md:mb-16">
            <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full border-4 border-bg-dark bg-accent-cyan shadow shadow-accent-cyan/50 z-10" />
            <div className="ml-12 md:ml-0 md:mr-12">
              <div className="p-6 rounded-xl glass-panel relative transition-all duration-300 hover:border-accent-cyan/20">
                <span className="text-xs font-mono font-bold text-accent-cyan">Month 5</span>
                <h3 className="text-lg font-bold font-display text-text-primary mt-1 mb-3">
                  Testing and HUD Optimization
                </h3>
                <ul className="text-xs text-text-secondary flex flex-col gap-2 list-disc list-inside">
                  <li>Test cognitive load and overlay readability parameters</li>
                  <li>Improve layout clarity and display timing of card elements</li>
                  <li>Refine onboarding and contextual learning sessions</li>
                </ul>
              </div>
            </div>
            <div className="hidden md:block" />
          </div>

          {/* Month 6 (Right Column on Desktop) */}
          <div className="relative grid grid-cols-1 md:grid-cols-2 gap-0 items-center">
            <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full border-4 border-bg-dark bg-accent-cyan shadow shadow-accent-cyan/50 z-10" />
            <div className="hidden md:block" />
            <div className="ml-12">
              <div className="p-6 rounded-xl glass-panel relative transition-all duration-300 hover:border-accent-cyan/20">
                <span className="text-xs font-mono font-bold text-accent-cyan">Month 6</span>
                <h3 className="text-lg font-bold font-display text-text-primary mt-1 mb-3">
                  Pilot-Ready Concept Release
                </h3>
                <ul className="text-xs text-text-secondary flex flex-col gap-2 list-disc list-inside">
                  <li>Package interface mocks for Android XR test groups</li>
                  <li>Complete prototype documentation and demonstration notes</li>
                  <li>Prepare walkthrough materials for future testing and iteration</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Section 9: Founder / Project Intent */}
      <SectionWrapper id="intent" className="border-t border-white/5 bg-gradient-to-b from-card-dark/10 to-transparent">
        <div className="max-w-3xl mx-auto flex flex-col items-center text-center gap-6">
          <span className="text-xs uppercase font-bold tracking-widest text-accent-cyan">
            Vision &amp; Philosophy
          </span>
          <h2 className="text-3xl font-bold font-display text-text-primary">
            Why this project exists.
          </h2>
          <p className="text-text-secondary text-base leading-relaxed italic">
            &ldquo;Lenzigo began with a simple frustration: most language learning still happens away from the situations where language is actually needed. Android XR creates an opportunity to rethink that. The goal is not to replace language study, but to make real-world practice more immediate, useful, and memorable.&rdquo;
          </p>
          <div className="mt-4 flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-accent-cyan/15 border border-accent-cyan/30 flex items-center justify-center font-bold text-accent-cyan">
              MN
            </div>
            <h4 className="text-sm font-semibold text-text-primary mt-2">Mehdi Naji</h4>
            <span className="text-xs text-text-secondary">Project Creator &amp; Developer</span>
          </div>
        </div>
      </SectionWrapper>

      {/* Section 10: Contact / Links & Footer */}
      <SectionWrapper id="contact" className="border-t border-white/5 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col gap-6">
            <h2 className="text-3xl font-bold font-display text-text-primary">
              Contact and Collaboration
            </h2>
            <p className="text-text-secondary text-sm leading-relaxed">
              Lenzigo is currently in the active design and prototyping phase. We are open to collaboration, feedback, and developer inquiries regarding the Android XR concept. The project concept, documentation, and site source are available on GitHub.
            </p>

            <div className="flex flex-wrap gap-4 mt-2">
              <a
                href="https://github.com/mehdinaji/Lenzigo"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-text-primary transition-all duration-300 hover:border-accent-cyan/30"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                </svg>
                Explore on GitHub
              </a>

              <a
                href="mailto:mehdi@lenzigo.dev"
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-accent-cyan/10 hover:bg-accent-cyan/15 border border-accent-cyan/20 text-xs font-semibold text-accent-cyan transition-all duration-300"
              >
                💬 Get in Touch via Email
              </a>
            </div>
          </div>

          {/* Styled Contact Card */}
          <div className="p-8 rounded-2xl glass-panel relative overflow-hidden flex flex-col gap-4">
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-accent-cyan to-accent-indigo" />
            <span className="text-[10px] uppercase font-bold tracking-widest text-accent-cyan">
              Project Status
            </span>
            <h3 className="text-xl font-bold font-display text-text-primary">
              Prototype in Development
            </h3>
            <p className="text-xs text-text-secondary leading-relaxed">
              We are actively developing interaction patterns and vocabulary models. If you are interested in the project, collaboration opportunities, or future Android XR testing, use the links to get in touch.
            </p>
            <div className="h-[1px] bg-white/5 w-full my-1" />
            <div className="flex items-center gap-3">
              <div className="w-2.5 h-2.5 rounded-full bg-accent-cyan animate-pulse" />
              <span className="text-[11px] font-mono text-text-secondary">
                Project Status: Prototype in Development
              </span>
            </div>
          </div>
        </div>

        {/* Footer info */}
        <div className="border-t border-white/5 mt-16 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 flex items-center justify-center">
              <svg viewBox="0 0 100 100" className="w-6 h-6 text-accent-cyan" fill="none">
                <circle cx="50" cy="50" r="42" stroke="currentColor" strokeWidth="10" />
                <circle cx="50" cy="50" r="8" fill="currentColor" />
              </svg>
            </div>
            <span className="text-sm font-semibold tracking-tight text-text-primary">
              Lenzigo
            </span>
          </div>

          <p className="text-[11px] text-text-secondary text-center md:text-right">
            © {new Date().getFullYear()} Lenzigo. Built as an Android XR concept for smart glasses.
          </p>
        </div>
      </SectionWrapper>
    </div>
  );
}
