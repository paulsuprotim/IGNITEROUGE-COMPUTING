import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { ChevronRight, Zap, Shield, Sparkles, Eye } from "lucide-react";
import { playIgnitionSound, subscribeAudioState } from "../utils/audio";
import { LaptopIllustration } from "./LaptopIllustration";
import Logo from "./Logo";
import { MODELS_BY_ID, ModelId } from "../data/models";

interface HeroProps {
  onEnlistModel: (modelId: ModelId) => void;
}

const LightningEffect = ({ isAudioActive = false }: { isAudioActive?: boolean }) => {
  return (
    <div className="absolute inset-0 pointer-events-none mix-blend-screen overflow-hidden">
      {/* Primary Bolt */}
      <motion.svg
        viewBox="0 0 200 600"
        preserveAspectRatio="none"
        className="absolute top-0 left-1/4 w-32 h-full opacity-0 text-sun-yellow drop-shadow-[0_0_15px_rgba(255,247,0,0.8)]"
        animate={{
          opacity: isAudioActive ? [0.4, 1, 0.2, 0.9, 0.4] : [0, 1, 0, 1, 0],
          x: [0, 10, -5, 0],
        }}
        transition={{
          duration: isAudioActive ? 0.25 : 0.4,
          repeat: Infinity,
          repeatDelay: isAudioActive ? 2 : 8,
          times: [0, 0.1, 0.2, 0.3, 1]
        }}
      >
        <motion.path
          d="M 150 0 L 100 200 L 180 180 L 80 400 L 140 380 L 50 600"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </motion.svg>

      {/* Screen Flash Overlay */}
      <motion.div
        className="absolute inset-0 bg-sun-yellow/5 pointer-events-none z-0"
        initial={{ opacity: 0 }}
        animate={{
          opacity: isAudioActive ? [0.1, 0.3, 0.05, 0.2, 0.1] : [0, 0.2, 0, 0.1, 0]
        }}
        transition={{
          duration: isAudioActive ? 0.25 : 0.4,
          repeat: Infinity,
          repeatDelay: isAudioActive ? 2 : 8,
          times: [0, 0.1, 0.2, 0.3, 1]
        }}
      />
    </div>
  );
};

export default function Hero({ onEnlistModel }: HeroProps) {
  const [isAudioActive, setIsAudioActive] = useState(false);
  const [selectedModel, setSelectedModel] = useState<ModelId>("zorvex");
  const [heroViewMode, setHeroViewMode] = useState<"photo" | "schematic">("photo");
  const [imgError, setImgError] = useState(false);

  const activeHeroModel = MODELS_BY_ID[selectedModel];

  useEffect(() => {
    // Only updates state on start/stop (zero 60fps re-render overhead)
    const unsubscribe = subscribeAudioState((playing) => {
      setIsAudioActive(playing);
    });
    return () => unsubscribe();
  }, []);

  return (
    <section 
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden [--audio-amp:0] [--audio-bass:0]" 
      id="hero"
    >
      {/* Dark Obsidian Geometric Atmospheric Background - Made Transparent */}
      <div className="absolute inset-0 z-0 bg-transparent pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(255,247,0,0.12),rgba(255,69,0,0.06),transparent)]" />
        <div className="absolute inset-0 bg-transparent pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-sun-yellow/40 to-transparent" />
      </div>

      {/* Moving Chakra positioned directly behind the Hero Area */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 overflow-hidden opacity-30 drop-shadow-[0_0_90px_rgba(255,247,0,0.35)]">
        <Logo size={780} showText={false} isWatermark={true} />
      </div>

      {/* Real-time Audio Amplitude Ambient Surge Glow */}
      <div 
        className="absolute inset-0 pointer-events-none transition-opacity duration-100 z-0"
        style={{
          opacity: "calc(var(--audio-amp, 0) * 1.5)",
          background: "radial-gradient(circle at 45% 45%, rgba(255, 247, 0, 0.18) 0%, rgba(255, 69, 0, 0.12) 40%, transparent 70%)",
        }}
      />

      {/* Grid Pattern Overlay */}
      <div 
        className="absolute inset-0 z-0 opacity-15 pointer-events-none" 
        style={{ backgroundImage: `radial-gradient(rgba(255, 247, 0, 0.4) 0.5px, transparent 0.5px)`, backgroundSize: '32px 32px' }} 
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            {/* Lightning Strike positioned behind text */}
            <LightningEffect isAudioActive={isAudioActive} />
            
            {/* India-First Brand Kicker */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="relative z-10 inline-flex items-center gap-2 px-3 py-1 rounded-full border border-sun-yellow/30 bg-sun-yellow/10 text-sun-yellow text-[10px] sm:text-[11px] uppercase tracking-[0.25em] font-display mb-4 animate-burn-sun"
            >
              <Zap size={12} fill="currentColor" /> Born in India • Built for the Underground
            </motion.div>

            {/* Brand Name Lockup */}
            <div className="relative z-10 font-mono text-xs uppercase tracking-[0.35em] text-sun-orange font-bold text-glow-orange mb-2">
              IGNITEROGUE COMPUTING
            </div>
            
            <h1 className="relative z-10 font-display text-4xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tighter leading-[0.88] mb-5 text-white">
              Ignite. <br />
              <span className="text-sun-yellow animate-burn-sun text-glow-sun">Rogue.</span> <br />
              Conquer.
            </h1>
            
            <p className="relative z-10 max-w-lg text-base sm:text-lg text-white/70 mb-6 leading-relaxed">
              Building India's first gaming laptop brand. High-performance, liquid-cooled beasts 
              engineered for Indian conditions—40°C hostel rooms, erratic voltage, and zero compromises.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-6">
              <a 
                href="#products" 
                onClick={() => playIgnitionSound()} 
                className="group bg-sun-yellow text-rogue-black px-7 py-3.5 rounded-sm font-display text-xs sm:text-sm uppercase tracking-widest font-bold flex items-center justify-center gap-2 transition-all hover:bg-white hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(255,247,0,0.3)] hover:shadow-[0_0_30px_rgba(255,247,0,0.5)] cursor-pointer" 
                id="hero-cta-btn"
              >
                Deploy Arsenal <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="#indian-conditions" 
                className="px-7 py-3.5 rounded-sm border border-white/20 font-display text-xs sm:text-sm uppercase tracking-widest text-white hover:border-sun-yellow hover:text-sun-yellow transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer" 
                id="hero-secondary-btn"
              >
                Indian Conditions
              </a>
            </div>
          </motion.div>

          {/* Clean, Original SVG Illustration of Flagship Angular Gaming Laptop (Replaces server-rack photo) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative hidden lg:block"
          >
            {/* Ambient dynamic pulse halo that expands on audio amplitude */}
            <div 
              className="absolute -inset-4 bg-gradient-to-br from-sun-yellow/20 via-sun-orange/20 to-rogue-blue/10 rounded-2xl blur-[70px] pointer-events-none transition-transform duration-75"
              style={{
                opacity: "calc(0.4 + var(--audio-amp, 0) * 0.8)",
                transform: "scale(calc(1 + var(--audio-amp, 0) * 0.15))",
              }}
            />
            
            {/* Showcase Container Frame */}
            <div 
              className="relative z-20 rounded-2xl bg-gradient-to-b from-[#18181C] to-[#0A0A0C] border border-white/10 p-5 shadow-2xl overflow-hidden group hover:border-sun-yellow/40 transition-colors"
              style={{
                boxShadow: "0 0 calc(var(--audio-amp, 0) * 50px) rgba(255, 247, 0, calc(var(--audio-amp, 0) * 0.5))"
              }}
            >
              {/* Header Badges & Model Switcher Tabs */}
              <div className="flex items-center justify-between mb-3 border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-sun-yellow animate-pulse" />
                  <span className="font-mono text-xs uppercase tracking-widest text-white/90 font-bold truncate">
                    {activeHeroModel.name}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  {/* View Mode Toggle */}
                  <button
                    onClick={() => setHeroViewMode((prev) => (prev === "photo" ? "schematic" : "photo"))}
                    className="flex items-center gap-1 text-[10px] font-mono uppercase text-white/70 hover:text-sun-yellow bg-black/60 px-2 py-0.5 rounded border border-white/10 transition-colors cursor-pointer"
                    title="Toggle photo render or schematic blueprint"
                  >
                    <Eye size={10} className="text-sun-yellow" />
                    <span>{heroViewMode === "schematic" ? "Render" : "Schematic"}</span>
                  </button>
                  <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase text-sun-yellow bg-sun-yellow/10 px-2 py-0.5 rounded border border-sun-yellow/20 shrink-0">
                    <Sparkles size={11} />
                    <span>{activeHeroModel.colorway}</span>
                  </div>
                </div>
              </div>

              {/* Model Selector Pills */}
              <div className="flex items-center gap-1.5 mb-3 bg-black/50 p-1 rounded-lg border border-white/5">
                {(["zorvex", "drakx", "kavix"] as const).map((mKey) => {
                  const m = MODELS_BY_ID[mKey];
                  const isSelected = selectedModel === mKey;
                  return (
                    <button
                      key={mKey}
                      type="button"
                      onClick={() => {
                        setSelectedModel(mKey);
                        setImgError(false);
                      }}
                      className={`flex-1 py-1.5 px-2 rounded text-[10px] font-mono uppercase tracking-wider transition-all cursor-pointer text-center whitespace-nowrap ${
                        isSelected
                          ? "bg-sun-yellow text-rogue-black font-bold shadow-md shadow-sun-yellow/20"
                          : "text-white/60 hover:text-white hover:bg-white/5"
                      }`}
                    >
                      {m.name}
                    </button>
                  );
                })}
              </div>

              {/* High-Resolution Model Visual Showcase */}
              <div className="w-full aspect-[4/3] flex items-center justify-center relative rounded-lg overflow-hidden bg-black/40 border border-white/5 shadow-inner">
                {heroViewMode === "schematic" || imgError ? (
                  <div className="w-full h-full p-2 flex items-center justify-center group-hover:scale-105 transition-transform duration-500">
                    <LaptopIllustration model={selectedModel} isHero={true} />
                  </div>
                ) : (
                  <div className="w-full h-full relative flex items-center justify-center overflow-hidden">
                    <img
                      src={activeHeroModel.image}
                      alt={`${activeHeroModel.name} — ${activeHeroModel.tagline}`}
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 select-none"
                    />
                    {/* Subtle atmospheric vignette */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                  </div>
                )}
              </div>

              {/* Tagline, Spec Strip, and Quick Configure */}
              <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between gap-3 text-xs font-mono">
                <div className="min-w-0">
                  <span className="text-sun-yellow italic font-medium block truncate">
                    {activeHeroModel.tagline}
                  </span>
                  <span className="text-white/65 text-[11px] block truncate">
                    {activeHeroModel.heroSpecsSummary}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onEnlistModel(selectedModel)}
                  className="px-3 py-1.5 rounded-sm bg-sun-yellow/15 border border-sun-yellow/40 text-sun-yellow hover:bg-sun-yellow hover:text-rogue-black font-display text-[10px] uppercase tracking-widest font-bold transition-colors cursor-pointer shrink-0 whitespace-nowrap"
                >
                  Configure
                </button>
              </div>
            </div>

            {/* Thermal Integrity Overlay Badge */}
            <div className="absolute -bottom-6 -left-6 z-30 bg-rogue-black/95 backdrop-blur-md border border-sun-yellow/50 p-4 rounded-lg border-glow-sun animate-burn-sun shadow-2xl">
               <div className="flex items-center gap-3">
                  <div className="bg-sun-yellow/20 p-2.5 rounded text-sun-yellow">
                    <Shield size={20} />
                  </div>
                  <div>
                    <div className="font-display text-xs uppercase tracking-tighter text-white">Liquid Cooling System</div>
                    <div className="text-[10px] text-white/50 uppercase tracking-widest">
                      {isAudioActive ? "Acoustic Overclock Active • 40°C Rated" : "40°C Ambient Optimized"}
                    </div>
                  </div>
               </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
