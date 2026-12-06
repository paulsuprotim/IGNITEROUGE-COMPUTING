import { motion } from "motion/react";
import { Menu, X, Volume2, Settings } from "lucide-react";
import { useState } from "react";
import Logo from "./Logo";
import BootSoundModal from "./BootSoundModal";
import { playIgnitionSound } from "../utils/audio";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isPlayingSound, setIsPlayingSound] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handlePlaySound = async () => {
    setIsPlayingSound(true);
    await playIgnitionSound();
    setTimeout(() => setIsPlayingSound(false), 2200);
  };

  const navLinks = [
    { name: "Laptops", href: "#products" },
    { name: "Liquid Tech", href: "#indian-conditions" },
    { name: "Support Base", href: "#indian-conditions" },
    { name: "Brand", href: "#brand" },
    { name: "Support", href: "#support" },
  ];

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-40 bg-rogue-deep/90 backdrop-blur-md border-b border-white/10" id="main-navbar">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 gap-2 sm:gap-4">
            <Logo />

            {/* Desktop Navigation (>= lg screens: 1024px+) */}
            <div className="hidden lg:flex items-center gap-6 xl:gap-8 shrink-0">
              <div className="flex items-center gap-3 xl:gap-5">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="font-display text-xs uppercase tracking-widest text-white/80 hover:text-sun-yellow transition-colors px-2 py-1.5 shrink-0 whitespace-nowrap"
                    id={`nav-link-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {link.name}
                  </a>
                ))}
              </div>

              {/* Action Buttons Cluster */}
              <div className="flex items-center gap-3 xl:gap-4 shrink-0">
                {/* Ignition Sound Play & Configure Buttons */}
                <div className="flex items-center rounded-sm border border-sun-yellow/30 bg-sun-yellow/10 overflow-hidden shrink-0">
                  <button
                    onClick={handlePlaySound}
                    title="Play Boot Sound"
                    className={`flex items-center gap-2 text-sun-yellow px-3 py-1.5 font-display text-[11px] uppercase tracking-wider hover:bg-sun-yellow/20 transition-all duration-300 shrink-0 whitespace-nowrap cursor-pointer ${
                      isPlayingSound ? "bg-sun-yellow/30 shadow-[0_0_12px_rgba(255,247,0,0.5)]" : ""
                    }`}
                    id="nav-sound-btn"
                  >
                    <Volume2 size={15} className={isPlayingSound ? "animate-bounce text-sun-yellow" : ""} />
                    <span>Boot Sound</span>
                  </button>

                  <button
                    onClick={() => setIsModalOpen(true)}
                    title="Change / Upload Boot MP3"
                    className="p-1.5 text-sun-yellow border-l border-sun-yellow/30 hover:bg-sun-yellow/30 transition-colors shrink-0 flex items-center justify-center cursor-pointer"
                    id="nav-sound-config-btn"
                  >
                    <Settings size={14} />
                  </button>
                </div>

                <a
                  href="#products"
                  className="bg-sun-yellow text-rogue-black px-5 xl:px-6 py-2 rounded-sm font-display text-xs uppercase tracking-widest font-bold hover:bg-white transition-all duration-300 transform-gpu hover:scale-105 origin-center shrink-0 whitespace-nowrap"
                  id="nav-enlist-btn"
                >
                  Enlist
                </a>
              </div>
            </div>

            {/* Mobile & Tablet Controls (< lg screens: < 1024px) */}
            <div className="lg:hidden flex items-center gap-2 sm:gap-3 shrink-0">
              {/* Ignition Sound Pill */}
              <div className="flex items-center rounded-sm border border-sun-yellow/30 bg-sun-yellow/10 overflow-hidden shrink-0">
                <button
                  onClick={handlePlaySound}
                  title="Play Boot Sound"
                  className={`flex items-center gap-1.5 p-2 sm:px-2.5 sm:py-1.5 text-sun-yellow hover:bg-sun-yellow/20 transition-all shrink-0 cursor-pointer ${
                    isPlayingSound ? "bg-sun-yellow/30 shadow-[0_0_12px_rgba(255,247,0,0.5)]" : ""
                  }`}
                  id="mobile-sound-btn"
                >
                  <Volume2 size={16} className={isPlayingSound ? "animate-pulse text-sun-yellow" : ""} />
                  <span className="hidden sm:inline font-display text-[10px] uppercase tracking-wider">Sound</span>
                </button>

                <button
                  onClick={() => setIsModalOpen(true)}
                  title="Audio Settings"
                  className="p-2 sm:p-1.5 text-sun-yellow border-l border-sun-yellow/30 hover:bg-sun-yellow/20 transition-colors shrink-0 flex items-center justify-center cursor-pointer"
                  id="mobile-sound-settings-btn"
                >
                  <Settings size={15} />
                </button>
              </div>

              {/* Tablet Enlist Quick Action */}
              <a
                href="#products"
                className="hidden sm:inline-flex bg-sun-yellow text-rogue-black px-3.5 py-1.5 rounded-sm font-display text-[11px] uppercase tracking-widest font-bold hover:bg-white transition-all shrink-0 whitespace-nowrap"
              >
                Enlist
              </a>

              {/* Hamburger Menu Toggle */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 text-white hover:text-sun-yellow transition-colors rounded-sm hover:bg-white/5 shrink-0 flex items-center justify-center cursor-pointer"
                id="mobile-menu-btn"
                aria-label="Toggle navigation menu"
              >
                {isOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>

        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:hidden bg-rogue-black/95 backdrop-blur-xl border-b border-white/10"
            id="mobile-nav-content"
          >
            <div className="px-3 pt-3 pb-4 space-y-1 sm:px-4 max-w-lg mx-auto">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-4 py-3 rounded-sm font-display text-sm uppercase tracking-widest text-white/90 hover:bg-sun-yellow/10 hover:text-sun-yellow transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-3 border-t border-white/10 flex flex-col gap-2.5">
                <button
                  onClick={handlePlaySound}
                  className="w-full border border-sun-yellow/40 bg-sun-yellow/10 text-sun-yellow px-4 py-2.5 rounded-sm font-display text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-sun-yellow/20 transition-colors cursor-pointer"
                >
                  <Volume2 size={16} /> Play Boot Sound
                </button>
                <button
                  onClick={() => {
                    setIsModalOpen(true);
                    setIsOpen(false);
                  }}
                  className="w-full border border-white/20 bg-white/5 text-white px-4 py-2.5 rounded-sm font-display text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <Settings size={16} /> Change Boot Audio (MP3)
                </button>
                <a
                  href="#products"
                  onClick={() => setIsOpen(false)}
                  className="w-full bg-sun-yellow text-rogue-black text-center px-6 py-2.5 rounded-sm font-display text-xs uppercase tracking-widest font-bold hover:bg-white transition-colors"
                >
                  Enlist
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </nav>

      <BootSoundModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}
