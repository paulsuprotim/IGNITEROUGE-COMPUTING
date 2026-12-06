import { useState } from "react";
import { motion } from "motion/react";
import { Monitor, Zap, Cpu, Layers, Wind, ArrowRight, Eye, Sparkles } from "lucide-react";
import { LaptopIllustration } from "./LaptopIllustration";
import { LAPTOP_MODELS, ModelId, SpecItem } from "../data/models";

interface ProductsProps {
  onEnlistModel: (modelId: ModelId) => void;
}

function getSpecIcon(label: SpecItem["label"]) {
  switch (label) {
    case "Display":
      return <Monitor size={15} className="text-sun-yellow animate-burn-sun shrink-0" />;
    case "GPU":
      return <Zap size={15} className="text-sun-orange animate-burn-red shrink-0" />;
    case "CPU":
      return <Cpu size={15} className="text-sun-yellow animate-burn-sun shrink-0" />;
    case "RAM":
      return <Layers size={15} className="text-white/70 shrink-0" />;
    case "Cooling":
      return <Wind size={15} className="text-sun-yellow animate-burn-sun shrink-0" />;
  }
}

export default function Products({ onEnlistModel }: ProductsProps) {
  const [viewMode, setViewMode] = useState<Record<ModelId, "photo" | "schematic">>({
    kavix: "photo",
    drakx: "photo",
    zorvex: "photo",
  });
  const [imgErrors, setImgErrors] = useState<Record<ModelId, boolean>>({
    kavix: false,
    drakx: false,
    zorvex: false,
  });

  const toggleViewMode = (id: ModelId) => {
    setViewMode((prev) => ({
      ...prev,
      [id]: prev[id] === "schematic" ? "photo" : "schematic",
    }));
  };

  return (
    <section className="py-24 bg-rogue-black relative overflow-hidden" id="products">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-sun-yellow/30 bg-sun-yellow/10 text-sun-yellow text-[10px] uppercase tracking-[0.25em] font-display mb-3 animate-burn-sun">
            Arsenal Matrix • Indian Engineering
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-black uppercase tracking-tighter mb-4 text-white">
            The <span className="text-sun-yellow animate-burn-sun text-glow-sun">Arsenals</span>
          </h2>
          <p className="text-white/60 max-w-2xl text-xs sm:text-sm uppercase tracking-widest leading-relaxed">
            Choose your weapon. From the KAVIX 15 arrival tier to DRAKX 16 precision and ZORVEX 17 apex dominance. 
            Engineered with zero compromises for India's underground gaming echelon.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {LAPTOP_MODELS.map((product) => {
            const showSchematic = viewMode[product.id] === "schematic" || imgErrors[product.id];
            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -8 }}
                viewport={{ once: true }}
                transition={{
                  y: { duration: 0.3, ease: "easeOut" },
                  opacity: { duration: 0.5 },
                }}
                className="group relative bg-rogue-deep p-6 rounded-lg border border-white/10 hover:border-sun-yellow/40 hover:shadow-[0_20px_50px_rgba(0,0,0,0.6)] transition-all duration-500 overflow-hidden flex flex-col justify-between"
                id={`product-${product.cardId}`}
              >
                {/* Card Ambient Glow */}
                <div className="absolute -inset-1 bg-gradient-to-r from-sun-yellow/10 via-sun-orange/10 to-transparent opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 pointer-events-none" />

                <div className="relative z-10">
                  {/* Product Image / Illustration Container */}
                  <div className="mb-6 overflow-hidden rounded-md aspect-[4/3] bg-gradient-to-b from-[#141416] to-[#0A0A0C] border border-white/10 relative flex items-center justify-center group-hover:border-sun-yellow/30 transition-colors shadow-inner">
                    {/* Colorway Pill */}
                    <div className="absolute top-3 left-3 z-20 px-2.5 py-1 rounded-sm bg-black/80 border border-white/15 text-[10px] font-mono uppercase tracking-wider text-white/90 backdrop-blur-md shadow-md">
                      Colorway: <span className="text-sun-yellow font-bold">{product.colorway}</span>
                    </div>

                    {/* View Mode Toggle Button */}
                    <button
                      type="button"
                      onClick={() => toggleViewMode(product.id)}
                      className="absolute top-3 right-3 z-20 px-2.5 py-1 rounded-sm bg-black/80 hover:bg-black border border-white/15 text-[10px] font-mono uppercase tracking-wider text-white/80 hover:text-sun-yellow backdrop-blur-md transition-colors flex items-center gap-1.5 cursor-pointer shadow-md whitespace-nowrap"
                      title="Toggle render photo or schematic blueprint view"
                    >
                      <Eye size={12} className="text-sun-yellow" />
                      <span>{viewMode[product.id] === "schematic" ? "Render" : "Schematic"}</span>
                    </button>

                    {/* Main Visual Display */}
                    {showSchematic ? (
                      <div className="w-full h-full p-4 flex items-center justify-center group-hover:scale-105 transition-transform duration-500">
                        <LaptopIllustration model={product.id} />
                      </div>
                    ) : (
                      <div className="w-full h-full relative flex items-center justify-center overflow-hidden">
                        <img
                          src={product.image}
                          alt={`${product.name} — ${product.tagline}`}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setImgErrors((prev) => ({ ...prev, [product.id]: true }))
                          }
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 select-none"
                        />
                        {/* Atmospheric Vignette Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                      </div>
                    )}
                  </div>

                  {/* Product Title, Tagline, and Price */}
                  <div className="flex justify-between items-start mb-4">
                    <div className="pr-2">
                      <div className="font-display text-[10px] uppercase tracking-widest text-sun-orange mb-1 animate-burn-red font-bold">
                        {product.tier}
                      </div>
                      <h3 className="font-display text-xl sm:text-2xl font-black uppercase tracking-tight text-white group-hover:text-sun-yellow transition-colors leading-tight">
                        {product.name}
                      </h3>
                      {/* Final Hierarchy Tagline */}
                      <div className="font-mono text-xs text-sun-yellow/90 tracking-wider italic mt-1 font-medium flex items-center gap-1.5">
                        <Sparkles size={11} className="text-sun-yellow shrink-0" />
                        <span>{product.tagline}</span>
                      </div>
                    </div>
                    <div className="font-display text-lg sm:text-xl font-black text-sun-yellow shrink-0 tabular-nums">
                      {product.basePriceDisplay}
                    </div>
                  </div>

                  {/* Exactly 5 Spec Rows on every card */}
                  <div className="space-y-2.5 mb-8 bg-black/40 p-3.5 rounded border border-white/5">
                    {product.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="flex items-center justify-between text-xs py-1 border-b border-white/5 last:border-0"
                      >
                        <div className="flex items-center gap-2.5 text-white/50 font-medium">
                          {getSpecIcon(spec.label)}
                          <span>{spec.label}</span>
                        </div>
                        <span className="font-mono text-white/90 text-right font-medium">
                          {spec.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Button */}
                <div className="relative z-10">
                  <button
                    type="button"
                    onClick={() => onEnlistModel(product.id)}
                    className="w-full group/btn relative flex items-center justify-between p-3.5 bg-white/5 border border-white/10 rounded-sm font-display text-xs uppercase tracking-[0.2em] text-white hover:bg-sun-yellow hover:text-rogue-black transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-sun-yellow"
                  >
                    <span>Enlist Unit</span>
                    <ArrowRight size={15} className="group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
