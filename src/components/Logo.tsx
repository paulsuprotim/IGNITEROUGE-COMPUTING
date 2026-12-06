import { motion } from "motion/react";

interface LogoProps {
  className?: string;
  size?: number;
  showText?: boolean;
  isWatermark?: boolean;
}

export default function Logo({ className = "", size = 40, showText = true, isWatermark = false }: LogoProps) {
  const animationProps = { animate: { rotate: 360 } };
  const transitionProps = { transition: { duration: isWatermark ? 20 : 8, repeat: Infinity, ease: "linear" } };

  return (
    <div className={`flex items-center gap-2.5 sm:gap-3.5 shrink-0 min-w-0 select-none ${className}`} id="brand-logo">
      <motion.div 
        className="relative shrink-0 flex items-center justify-center"
        whileHover={isWatermark ? {} : { scale: 1.1 }}
        style={{ width: size, height: size }}
      >
        {/* Sudarshan Chakra SVG - Rotating and Fiery */}
        <motion.svg 
          viewBox="0 0 100 100" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
          {...animationProps}
          {...transitionProps}
        >
          <defs>
            <linearGradient id={isWatermark ? "chakraGradientWatermark" : "chakraGradient"} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FF0000" />
              <stop offset="50%" stopColor="#FFF700" />
              <stop offset="100%" stopColor="#FF4500" />
            </linearGradient>
          </defs>

          {/* Outer Serrated Rim (Teeth of the Chakra) */}
          <g>
            {[...Array(12)].map((_, i) => (
              <path
                key={i}
                d="M50 10 L54 22 L46 22 Z"
                fill="#FFF700"
                transform={`rotate(${i * 30} 50 50)`}
                className={isWatermark ? "" : "animate-pulse"}
              />
            ))}
          </g>

          {/* Main Circular Disc */}
          <circle 
            cx="50" cy="50" r="35" 
            stroke={`url(#${isWatermark ? "chakraGradientWatermark" : "chakraGradient"})`} 
            strokeWidth="4"
            className={isWatermark ? "" : "animate-burn-red"}
          />
          <circle 
            cx="50" cy="50" r="30" 
            stroke="#FFF700" 
            strokeWidth="1" 
            strokeDasharray="4 2"
          />

          {/* Interior Spokes */}
          {[...Array(8)].map((_, i) => (
            <line
              key={i}
              x1="50" y1="50"
              x2="50" y2="15"
              stroke="#FF0000"
              strokeWidth="2"
              transform={`rotate(${i * 45} 50 50)`}
              strokeLinecap="round"
            />
          ))}

          {/* Central Hub */}
          <circle cx="50" cy="50" r="8" fill="#FFF700" className={isWatermark ? "" : "animate-burn-sun"} />
          <circle cx="50" cy="50" r="4" fill="#FF0000" />
          
          {/* Flame Wisps - Hidden for watermark */}
          {!isWatermark && (
            <motion.path
              d="M50 10 Q60 0 50 -5"
              stroke="#FF4500"
              strokeWidth="2"
              fill="none"
              animate={{ opacity: [0, 1, 0], y: [0, -5] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          )}
        </motion.svg>

        {/* Global Fiery Glow - Hidden for watermark */}
        {!isWatermark && (
          <div className="absolute inset-0 bg-pure-red/5 blur-2xl rounded-full animate-pulse pointer-events-none" />
        )}
      </motion.div>

      {showText && (
        <div className="flex flex-col shrink-0 min-w-0">
          <motion.span 
            className="font-display text-lg xs:text-xl sm:text-2xl font-black tracking-tighter leading-none animate-burn-sun text-sun-yellow whitespace-nowrap"
          >
            IGNITEROGUE
          </motion.span>
          <motion.span 
            className="font-display text-[8px] sm:text-[9px] md:text-[10px] tracking-[0.35em] sm:tracking-[0.5em] uppercase opacity-80 leading-none text-sun-orange font-bold text-glow-orange whitespace-nowrap mt-0.5"
          >
            Computing
          </motion.span>
        </div>
      )}
    </div>
  );
}
