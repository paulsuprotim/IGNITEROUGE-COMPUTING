import { motion } from "motion/react";
import { Zap, ShieldCheck, Flame } from "lucide-react";

export default function BrandStory() {
  const highlights = [
    {
      icon: <Zap className="text-sun-yellow animate-burn-sun" size={24} />,
      title: "Born in India. Built for the underground.",
      description: "Engineered from the ground up on Indian soil for gamers who demand unapologetic frame rates, zero thermal compromises, and raw modular power."
    },
    {
      icon: <ShieldCheck className="text-sun-orange animate-burn-red" size={24} />,
      title: "Building India's first gaming laptop brand.",
      description: "Breaking free from passive imports with an indigenous hardware pedigree designed specifically for Indian gaming communities, LAN arenas, and extreme climates."
    },
    {
      icon: <Flame className="text-white opacity-85" size={24} />,
      title: "Custom Liquid-Cooled Chaos",
      description: "Total control over your RGB zones, unlocked BIOS overclocking, and rapid modular upgrades that adapt as your arsenal expands."
    }
  ];

  return (
    <section className="py-24 relative overflow-hidden bg-rogue-deep/40" id="brand">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          <div className="order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-sun-yellow/30 bg-sun-yellow/10 text-sun-yellow text-[10px] uppercase tracking-[0.25em] font-display mb-4 animate-burn-sun">
              The Genesis
            </div>
            
            <h2 className="font-display text-4xl md:text-6xl font-black uppercase tracking-tighter leading-none mb-8 text-white">
              Built for <br />
              <span className="text-sun-yellow animate-burn-sun text-glow-sun italic">The Underground.</span>
            </h2>
            
            <div className="space-y-10">
              {highlights.map((item, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.2 }}
                  className="flex gap-5"
                >
                  <div className="shrink-0 mt-1 p-2.5 rounded-md bg-white/5 border border-white/10">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="font-display text-base sm:text-lg uppercase tracking-wider font-bold mb-2 text-white">
                      {item.title}
                    </h3>
                    <p className="text-white/60 text-xs sm:text-sm leading-relaxed max-w-md">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="order-1 lg:order-2 relative">
            <motion.div
              style={{ rotate: -3 }}
              whileInView={{ rotate: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative z-10 p-8 sm:p-10 border border-white/10 bg-rogue-black/80 backdrop-blur-xl rounded-2xl shadow-2xl"
            >
              <div className="font-display text-[10px] uppercase tracking-[0.4em] text-sun-yellow mb-5 inline-block border-b border-sun-yellow/30 pb-1.5 font-bold">
                The IGNITEROGUE COMPUTING Manifesto
              </div>
              <p className="text-lg sm:text-2xl font-light italic text-white/95 leading-relaxed mb-8">
                "IGNITEROGUE COMPUTING is building India's first gaming laptop brand. Born in India, 
                built for the underground—blazing-fast GPUs, liquid-cooled beasts engineered for Indian conditions, 
                and customizable RGB chaos for gamers who dominate without compromise."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-1 bg-sun-orange" />
                <div className="font-display text-[11px] uppercase tracking-widest text-white/80 font-bold">
                  IGNITEROGUE COMPUTING • Est. Underground India
                </div>
              </div>
            </motion.div>
            
            {/* Background decorative text */}
            <div className="absolute -top-10 -right-6 opacity-5 font-display text-[130px] font-black leading-none select-none pointer-events-none text-sun-yellow">
              ROGUE
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
