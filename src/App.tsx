/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Products from "./components/Products";
import BrandStory from "./components/BrandStory";
import IndianConditions from "./components/IndianConditions";
import Footer from "./components/Footer";
import Logo from "./components/Logo";
import SplashScreen from "./components/SplashScreen";
import BackToTop from "./components/BackToTop";
import EnlistConfiguratorModal from "./components/EnlistConfiguratorModal";
import { ModelId } from "./data/models";
import { motion, useScroll, useSpring } from "motion/react";
import { initAutoIgnitionSound } from "./utils/audio";

export default function App() {
  const [configuratorModel, setConfiguratorModel] = useState<ModelId | null>(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    initAutoIgnitionSound();
  }, []);

  return (
    <div className="min-h-screen selection:bg-sun-orange selection:text-rogue-black overflow-x-hidden relative">
      {/* IGNITEROGUE COMPUTING Boot / Splash Screen */}
      <SplashScreen />

      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-sun-yellow z-[100] origin-left"
        style={{ scaleX }}
      />

      {/* Ambient Blazing Yellow Background Atmospheric Glows */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Top-Center Hero Blazing Yellow Light Beam */}
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[1100px] h-[650px] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-sun-yellow/15 via-sun-orange/8 to-transparent blur-3xl opacity-80" />
        
        {/* Mid-screen Right Blazing Yellow Ambient Touch */}
        <div className="absolute top-1/3 -right-40 w-[700px] h-[700px] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-sun-yellow/12 via-sun-orange/4 to-transparent blur-3xl opacity-75" />
        
        {/* Lower Left Blazing Yellow Ambient Touch */}
        <div className="absolute bottom-1/4 -left-40 w-[700px] h-[700px] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-sun-yellow/12 via-sun-orange/4 to-transparent blur-3xl opacity-75" />
        
        {/* Bottom Ambient Glow */}
        <div className="absolute -bottom-40 left-1/2 -translate-x-1/2 w-[1000px] h-[550px] bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-sun-yellow/15 via-sun-orange/5 to-transparent blur-3xl opacity-80" />
      </div>

      {/* Watermark Logo with Brand Colors */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden flex items-center justify-center opacity-[0.08] drop-shadow-[0_0_60px_rgba(255,247,0,0.25)]">
        <Logo size={850} showText={false} isWatermark={true} />
      </div>

      <Navbar />
      
      <main>
        <Hero onEnlistModel={(id) => setConfiguratorModel(id)} />
        
        {/* Transitional Section */}
        <div className="py-12 bg-gradient-to-b from-rogue-deep to-rogue-black border-y border-white/5 overflow-hidden">
           <div className="flex whitespace-nowrap overflow-hidden">
              <motion.div 
                initial={{ x: 0 }}
                animate={{ x: "-50%" }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="flex items-center gap-12 font-display text-[10px] uppercase tracking-[0.5em] text-white/20 py-2 will-change-transform"
              >
                {[...Array(10)].map((_, i) => (
                  <span key={i} className="flex items-center gap-4">
                    Ignite <span className="bg-white/20 w-1 h-1 rounded-full" /> Rogue <span className="bg-white/20 w-1 h-1 rounded-full" /> Conquer
                  </span>
                ))}
              </motion.div>
           </div>
        </div>

        <Products onEnlistModel={(id) => setConfiguratorModel(id)} />
        <BrandStory />
        <IndianConditions />
        
        {/* Support CTA */}
        <section className="py-20 bg-rogue-deep" id="support">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="font-display text-3xl md:text-5xl font-black uppercase tracking-tighter mb-6">
              Need <span className="text-sun-yellow animate-burn-sun">Tactical</span> Support?
            </h2>
            <p className="text-white/50 mb-10 tracking-widest text-sm uppercase">
              Our specialists are online 24/7. Whether it's optimization or custom hardware integration, we've got your back.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button className="bg-white text-rogue-black px-10 py-4 rounded-sm font-display text-xs uppercase tracking-widest font-bold hover:bg-sun-yellow hover:text-rogue-black transition-all transform hover:scale-105">
                Open Ticket
              </button>
              <button className="bg-rogue-black border border-white/10 px-10 py-4 rounded-sm font-display text-xs uppercase tracking-widest hover:border-sun-orange hover:text-sun-orange transition-all">
                Manual Archive
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <BackToTop />

      <EnlistConfiguratorModal
        isOpen={configuratorModel !== null}
        initialModelId={configuratorModel ?? "zorvex"}
        onClose={() => setConfiguratorModel(null)}
      />
    </div>
  );
}
