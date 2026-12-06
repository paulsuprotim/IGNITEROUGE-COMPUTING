import { useState, useEffect, ChangeEvent, DragEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import Logo from "./Logo";
import { playIgnitionSound, saveAudioFile, getStoredAudioFileName } from "../utils/audio";
import { Volume2, Upload, Check, Music } from "lucide-react";

interface SplashScreenProps {
  onComplete?: () => void;
}

export default function SplashScreen({ onComplete }: SplashScreenProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [soundFired, setSoundFired] = useState(false);
  const [customFileName, setCustomFileName] = useState<string | null>(getStoredAudioFileName());
  const [uploadNotice, setUploadNotice] = useState<string | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);

  useEffect(() => {
    // Attempt to fire opening sound immediately on boot
    const timerAudio = setTimeout(async () => {
      const played = await playIgnitionSound();
      if (played) setSoundFired(true);
    }, 250);

    // Lock body scroll during boot sequence
    document.body.style.overflow = "hidden";

    // Auto-complete after 4.5 seconds
    const timerExit = setTimeout(() => {
      setIsVisible(false);
      document.body.style.overflow = "auto";
      if (onComplete) onComplete();
    }, 4500);

    return () => {
      clearTimeout(timerAudio);
      clearTimeout(timerExit);
      document.body.style.overflow = "auto";
    };
  }, [onComplete]);

  const handleManualTrigger = () => {
    playIgnitionSound();
    setSoundFired(true);
  };

  const processAudioFile = async (file: File) => {
    setUploadNotice(`Uploading: ${file.name}...`);
    const saved = await saveAudioFile(file, file.name);
    if (saved) {
      setCustomFileName(file.name);
      setUploadNotice(`Installed & Playing: ${file.name}`);
      await playIgnitionSound();
      setSoundFired(true);
      setTimeout(() => setUploadNotice(null), 4000);
    } else {
      setUploadNotice(`Upload failed. Try again.`);
      setTimeout(() => setUploadNotice(null), 3000);
    }
  };

  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processAudioFile(file);
    }
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processAudioFile(file);
    }
  };

  const handleSkip = () => {
    setIsVisible(false);
    document.body.style.overflow = "auto";
    if (onComplete) onComplete();
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          id="igniterogue-splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: "easeInOut" } }}
          onClick={handleManualTrigger}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#080808] cursor-pointer select-none overflow-hidden transition-colors duration-300 ${
            isDragOver ? "bg-sun-yellow/10 ring-4 ring-sun-yellow/50" : ""
          }`}
        >
          {/* Subtle Background Energy Radial Gradients */}
          <div className="absolute inset-[-20%] pointer-events-none animate-pulse opacity-60 bg-[radial-gradient(circle_at_center,rgba(255,247,0,0.06)_0%,transparent_25%),radial-gradient(circle_at_center,rgba(255,69,0,0.08)_0%,transparent_45%)]" />

          {/* Central Animated IGNITEROGUE Brand Mark */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88, filter: "brightness(0.3) blur(10px)" }}
            animate={{ 
              opacity: 1, 
              scale: 1, 
              filter: "brightness(1.15) blur(0px)",
            }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            className="relative flex flex-col items-center justify-center p-8 rounded-2xl drop-shadow-[0_0_35px_rgba(255,140,0,0.45)]"
          >
            {/* Logo Mark with Sudarshan Chakra & Glowing Typography */}
            <Logo size={140} showText={false} />

            <div className="mt-6 flex flex-col items-center text-center">
              <span className="font-display text-4xl sm:text-6xl font-black tracking-wider text-sun-yellow animate-burn-sun">
                IGNITEROGUE
              </span>
              <span className="font-display text-xs sm:text-sm tracking-[0.6em] uppercase text-sun-orange font-bold text-glow-orange mt-1">
                COMPUTING
              </span>
            </div>
          </motion.div>

          {/* Drag and Drop Overlay Indicator */}
          {isDragOver && (
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/80 backdrop-blur-sm pointer-events-none">
              <Upload size={48} className="text-sun-yellow animate-bounce mb-3" />
              <span className="font-display text-lg uppercase tracking-widest text-sun-yellow">
                Drop your MP3 here to set as Boot Sound
              </span>
            </div>
          )}

          {/* Bottom System Status Bar & Audio Upload */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.5 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2.5 max-w-md w-full px-4"
          >
            <div className="flex items-center gap-3 px-6 py-2 rounded-full border border-sun-yellow/20 bg-black/60 backdrop-blur-sm">
              <span className="w-2.5 h-2.5 rounded-full bg-sun-yellow shadow-[0_0_10px_#fff700,0_0_20px_#ff4500] animate-ping" />
              <span className="font-display text-[10px] sm:text-xs tracking-[0.4em] uppercase text-sun-yellow/90 font-bold whitespace-nowrap">
                SYSTEM READY • IGNITED STATE
              </span>
            </div>

            {/* Direct Upload Prompt / Active Track Display */}
            <div className="w-full flex justify-center" onClick={(e) => e.stopPropagation()}>
              <label 
                htmlFor="splash-audio-input"
                className="cursor-pointer text-xs uppercase font-display tracking-wider text-white/80 hover:text-sun-yellow flex items-center justify-center gap-2 transition-all bg-black/60 hover:bg-black/90 px-4 py-2 rounded-md border border-sun-yellow/30 hover:border-sun-yellow shadow-[0_0_15px_rgba(0,0,0,0.5)] w-full max-w-sm"
              >
                {customFileName ? (
                  <>
                    <Check size={14} className="text-sun-yellow shrink-0" />
                    <span className="truncate text-sun-yellow font-mono text-[11px]">
                      {customFileName}
                    </span>
                    <span className="text-[10px] text-white/40 ml-auto shrink-0">(Change)</span>
                  </>
                ) : (
                  <>
                    <Check size={14} className="text-sun-yellow shrink-0" />
                    <span className="text-white/90 font-mono text-[11px]">IGNITEROGUE Boot MP3 (Active)</span>
                    <Upload size={13} className="text-sun-yellow ml-auto shrink-0" />
                  </>
                )}
                <input
                  id="splash-audio-input"
                  type="file"
                  accept="audio/*,.mp3,.wav,.m4a,.ogg"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            </div>

            {uploadNotice && (
              <span className="text-[11px] text-sun-yellow font-display uppercase tracking-wider bg-sun-yellow/10 px-3 py-1 rounded border border-sun-yellow/30 animate-pulse">
                {uploadNotice}
              </span>
            )}
          </motion.div>

          {/* Sound Indicator / Skip prompt */}
          <div className="absolute top-6 right-6 flex items-center gap-2.5 z-10">
            {!soundFired && (
              <span className="text-[10px] uppercase font-display tracking-widest text-sun-yellow/90 bg-sun-yellow/15 px-3 py-1.5 rounded border border-sun-yellow/40 flex items-center gap-1.5 animate-bounce shadow-[0_0_10px_rgba(255,247,0,0.2)]">
                <Volume2 size={13} /> Tap screen to play sound
              </span>
            )}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleSkip();
              }}
              className="text-[10px] uppercase font-display tracking-widest text-white/50 hover:text-white px-3 py-1.5 rounded border border-white/10 hover:border-white/30 transition-colors bg-black/40"
            >
              Skip [ESC]
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
