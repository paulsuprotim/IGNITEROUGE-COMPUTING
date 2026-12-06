import { motion } from "motion/react";
import { Flame, Shield, Zap, Wrench, CheckCircle2, Cpu } from "lucide-react";

export default function IndianConditions() {
  const cards = [
    {
      id: "heat",
      title: "Heat",
      badge: "40°C Ambient Engineered",
      icon: <Flame className="w-6 h-6 text-sun-orange animate-burn-red" />,
      description: "Cooling designed for 40°C summers and non-AC hostel rooms. High-pressure vapor chambers and liquid cooling loops ensure sustained boost clocks without thermal throttling.",
      metrics: ["Sustained 175W TGP", "0% Thermal Throttling", "Zero Hostel Meltdowns"],
      accentBorder: "group-hover:border-sun-orange/40",
      accentGlow: "from-sun-orange/20 to-transparent",
    },
    {
      id: "dust",
      title: "Dust",
      badge: "Self-Cleaning Filtration",
      icon: <Shield className="w-6 h-6 text-sun-yellow animate-burn-sun" />,
      description: "Filtered intakes and easy-clean design. Ultra-dense magnetic micro-mesh filters stop dust before it touches copper fins, with toolless quick-release access for instant clearing.",
      metrics: ["Sub-micron Intake Mesh", "Anti-Dust Exhaust Blades", "Toolless Filter Clean"],
      accentBorder: "group-hover:border-sun-yellow/40",
      accentGlow: "from-sun-yellow/20 to-transparent",
    },
    {
      id: "power",
      title: "Power",
      badge: "Grid Voltage Armor",
      icon: <Zap className="w-6 h-6 text-sun-yellow animate-burn-sun" />,
      description: "Surge-protected USB-C charging, safe for voltage swings and power cuts. Built-in industrial varistors absorb erratic grid spikes and sudden hostel brownouts without frame drops.",
      metrics: ["Surge Protection to 440V", "GaN USB-C 140W Backup", "Brownout Buffer Circuit"],
      accentBorder: "group-hover:border-sun-yellow/40",
      accentGlow: "from-sun-yellow/20 to-transparent",
    },
    {
      id: "service",
      title: "Service",
      badge: "48-Hour Native Turnaround",
      icon: <Wrench className="w-6 h-6 text-sun-orange animate-burn-red" />,
      description: "48-hour repair promise, doorstep pickup, spare parts stocked in India. Direct access to our Bengaluru & NCR engineering bases with genuine replacement components ready on demand.",
      metrics: ["48-Hour Repair SLA", "Doorstep Express Pickup", "100% Indian Parts Depot"],
      accentBorder: "group-hover:border-sun-orange/40",
      accentGlow: "from-sun-orange/20 to-transparent",
    },
  ];

  return (
    <section 
      className="py-24 bg-gradient-to-b from-rogue-black via-rogue-deep to-rogue-black relative overflow-hidden" 
      id="indian-conditions"
    >
      {/* Anchor aliases for smooth navigation */}
      <div id="liquid-tech" className="absolute -top-24" />
      <div id="tech" className="absolute -top-24" />
      <div id="support-base" className="absolute -top-24" />

      {/* Ambient background glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] bg-sun-yellow/5 blur-[120px] pointer-events-none rounded-full" />
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-sun-orange/5 blur-[100px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-sun-yellow/30 bg-sun-yellow/10 text-sun-yellow text-[10px] uppercase tracking-[0.25em] font-display mb-4 animate-burn-sun"
          >
            <Cpu size={12} /> Indian Subcontinent Architecture
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tighter text-white mb-6"
          >
            BUILT FOR <span className="text-sun-yellow animate-burn-sun text-glow-sun">INDIAN CONDITIONS</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/60 text-sm sm:text-base leading-relaxed tracking-wide"
          >
            Foreign flagships fail when tested against 42°C summer heatwaves, dusty rooms, and voltage swings. 
            IGNITEROGUE COMPUTING was engineered from the motherboard up to conquer real Indian operating environments.
          </motion.p>
        </div>

        {/* 4 Condition Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, idx) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15, duration: 0.5 }}
              whileHover={{ y: -6 }}
              className={`group relative bg-rogue-deep/80 backdrop-blur-md p-6 rounded-lg border border-white/10 ${card.accentBorder} transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-lg`}
            >
              {/* Radial Hover Glow */}
              <div className={`absolute -top-24 -right-24 w-48 h-48 bg-gradient-to-br ${card.accentGlow} rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />

              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2.5 rounded-md bg-white/5 border border-white/10 text-white group-hover:scale-110 transition-transform duration-300">
                    {card.icon}
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-sun-yellow/80 bg-sun-yellow/10 px-2 py-0.5 rounded border border-sun-yellow/20">
                    {card.badge}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-white mb-3 group-hover:text-sun-yellow transition-colors">
                  {card.title}
                </h3>

                <p className="text-white/60 text-xs sm:text-sm leading-relaxed mb-6">
                  {card.description}
                </p>
              </div>

              {/* Sub-features / Proof points */}
              <div className="pt-4 border-t border-white/5 space-y-2">
                {card.metrics.map((metric, mIdx) => (
                  <div key={mIdx} className="flex items-center gap-2 text-[11px] text-white/50 group-hover:text-white/70 transition-colors">
                    <CheckCircle2 size={12} className="text-sun-yellow shrink-0" />
                    <span>{metric}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
