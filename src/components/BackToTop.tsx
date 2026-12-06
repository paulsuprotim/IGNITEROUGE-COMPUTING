import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronUp } from "lucide-react";

export default function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const heroElement = document.getElementById("hero");
      // Calculate hero threshold; fallback to 70% of innerHeight if hero element is not yet found
      const threshold = heroElement 
        ? heroElement.offsetTop + heroElement.offsetHeight - 120 
        : window.innerHeight * 0.7;

      setIsVisible(window.scrollY > threshold);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    
    // Check initial scroll position
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          id="back-to-top-btn"
          onClick={scrollToTop}
          initial={{ opacity: 0, y: 16, scale: 0.85 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.85 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          aria-label="Back to Top"
          title="Back to Top"
          className="fixed bottom-6 right-6 z-40 flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-sm border border-sun-yellow/40 bg-rogue-deep/90 text-sun-yellow backdrop-blur-md shadow-[0_4px_20px_rgba(0,0,0,0.6)] hover:bg-sun-yellow hover:text-rogue-black hover:border-sun-yellow hover:shadow-[0_0_20px_rgba(255,247,0,0.5)] transition-colors duration-200 group cursor-pointer focus:outline-none focus:ring-2 focus:ring-sun-yellow/60"
        >
          <ChevronUp 
            size={20} 
            className="group-hover:-translate-y-0.5 transition-transform duration-200 stroke-[2.5]" 
          />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
