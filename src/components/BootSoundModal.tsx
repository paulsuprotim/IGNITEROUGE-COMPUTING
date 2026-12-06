import { useState, useEffect, ChangeEvent, DragEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Volume2, Upload, Check, AlertCircle, RefreshCw, Music } from "lucide-react";
import { 
  playIgnitionSound, 
  stopIgnitionSound, 
  saveAudioFile, 
  getStoredAudioFileName, 
  clearCustomAudio 
} from "../utils/audio";

interface BootSoundModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BootSoundModal({ isOpen, onClose }: BootSoundModalProps) {
  const [fileName, setFileName] = useState<string | null>(getStoredAudioFileName());
  const [isUploading, setIsUploading] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  useEffect(() => {
    setFileName(getStoredAudioFileName());
  }, [isOpen]);

  const handleProcessFile = async (file: File) => {
    setIsUploading(true);
    setStatusMsg("Installing audio file into IGNITEROGUE boot engine...");
    
    try {
      const success = await saveAudioFile(file, file.name);
      if (success) {
        setFileName(file.name);
        setStatusMsg("Boot sound successfully updated! Testing playback...");
        setIsPlaying(true);
        await playIgnitionSound();
        setTimeout(() => setIsPlaying(false), 4500);
      } else {
        setStatusMsg("Failed to store audio file. Please try another file.");
      }
    } catch {
      setStatusMsg("An error occurred during audio upload.");
    } finally {
      setIsUploading(false);
    }
  };

  const handleFileInput = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleProcessFile(file);
    }
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleProcessFile(file);
    }
  };

  const handleTestSound = async () => {
    if (isPlaying) {
      stopIgnitionSound();
      setIsPlaying(false);
    } else {
      setIsPlaying(true);
      const played = await playIgnitionSound();
      if (!played) {
        setStatusMsg("Autoplay prevented by browser. Click again to play.");
      }
      setTimeout(() => setIsPlaying(false), 4500);
    }
  };

  const handleReset = async () => {
    stopIgnitionSound();
    setIsPlaying(false);
    await clearCustomAudio();
    setFileName(null);
    setStatusMsg("Restored default IGNITEROGUE system sound.");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            className="relative w-full max-w-lg bg-rogue-deep/95 border border-sun-yellow/40 rounded-lg p-6 shadow-[0_0_50px_rgba(255,247,0,0.15)] text-white"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-5">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded bg-sun-yellow/10 text-sun-yellow border border-sun-yellow/20">
                  <Music size={20} />
                </div>
                <div>
                  <h3 className="font-display text-base uppercase tracking-wider text-white">
                    Boot Audio Manager
                  </h3>
                  <p className="text-xs text-white/50">
                    Set the exact MP3 sound that plays when the website opens
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="text-white/40 hover:text-white transition-colors p-1"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>

            {/* Current Active Sound Badge */}
            <div className="mb-5 p-3.5 rounded bg-white/5 border border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3 overflow-hidden">
                <div className="w-2.5 h-2.5 rounded-full bg-sun-yellow shadow-[0_0_8px_#fff700] shrink-0" />
                <div className="truncate">
                  <span className="text-[11px] uppercase tracking-widest text-white/40 block">Active Boot Sound</span>
                  <span className="font-mono text-xs text-sun-yellow font-medium truncate block">
                    {fileName || "igniterogue-boot.mp3 (Default)"}
                  </span>
                </div>
              </div>
              <button
                onClick={handleTestSound}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-display uppercase tracking-wider transition-all duration-300 ${
                  isPlaying 
                    ? "bg-sun-yellow text-black shadow-[0_0_15px_rgba(255,247,0,0.5)]" 
                    : "border border-sun-yellow/40 bg-sun-yellow/10 text-sun-yellow hover:bg-sun-yellow/20"
                }`}
              >
                <Volume2 size={14} className={isPlaying ? "animate-pulse" : ""} />
                {isPlaying ? "Stop" : "Test"}
              </button>
            </div>

            {/* Drop Zone */}
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragOver(true);
              }}
              onDragLeave={() => setIsDragOver(false)}
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-lg p-6 text-center transition-all ${
                isDragOver 
                  ? "border-sun-yellow bg-sun-yellow/10 shadow-[0_0_20px_rgba(255,247,0,0.2)]" 
                  : "border-white/20 bg-black/40 hover:border-sun-yellow/40 hover:bg-white/5"
              }`}
            >
              <input
                type="file"
                id="audio-upload-modal-input"
                accept="audio/*,.mp3,.wav,.ogg,.m4a"
                onChange={handleFileInput}
                className="hidden"
              />
              <label
                htmlFor="audio-upload-modal-input"
                className="flex flex-col items-center cursor-pointer select-none"
              >
                <div className="p-3 rounded-full bg-sun-yellow/10 text-sun-yellow border border-sun-yellow/30 mb-3">
                  <Upload size={24} />
                </div>
                <span className="font-display text-sm uppercase tracking-wider text-white mb-1">
                  Click to Browse or Drag & Drop Your MP3
                </span>
                <span className="text-xs text-white/50 max-w-xs">
                  Upload your original audio file (.mp3, .wav). Stored losslessly with original pitch and full vocal clarity.
                </span>
              </label>
            </div>

            {/* Status Message */}
            {statusMsg && (
              <div className="mt-4 p-2.5 rounded bg-sun-yellow/10 border border-sun-yellow/30 text-xs text-sun-yellow flex items-center gap-2">
                <Check size={14} className="shrink-0" />
                <span>{statusMsg}</span>
              </div>
            )}

            {/* Footer Actions */}
            <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-white/50">
              <div className="flex items-center gap-1 text-[11px]">
                <AlertCircle size={13} className="text-sun-yellow" />
                <span>Synchronized across web instances</span>
              </div>
              <div className="flex items-center gap-2">
                {fileName && (
                  <button
                    onClick={handleReset}
                    className="flex items-center gap-1 px-3 py-1.5 rounded hover:bg-white/10 text-white/60 hover:text-white transition-colors"
                  >
                    <RefreshCw size={12} /> Reset Default
                  </button>
                )}
                <button
                  onClick={onClose}
                  className="bg-sun-yellow text-black font-display text-xs uppercase tracking-wider px-4 py-1.5 rounded hover:bg-white transition-colors"
                >
                  Done
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
