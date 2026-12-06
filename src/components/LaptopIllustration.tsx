import React from "react";

interface LaptopIllustrationProps {
  model: "kavix" | "drakx" | "zorvex";
  className?: string;
  isHero?: boolean;
}

export function LaptopIllustration({ model, className = "", isHero = false }: LaptopIllustrationProps) {
  if (model === "kavix") {
    // KAVIX 15: Cyber White colorway with glowing RGB keyboard & angular cyber chassis
    return (
      <svg
        viewBox="0 0 600 450"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`w-full h-full select-none ${className}`}
      >
        <defs>
          <linearGradient id="kavixChassis" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="45%" stopColor="#E2E8F0" />
            <stop offset="100%" stopColor="#CBD5E1" />
          </linearGradient>
          <linearGradient id="kavixKeyboardDeck" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1E293B" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>
          <linearGradient id="kavixScreen" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#050B14" />
            <stop offset="50%" stopColor="#0A1628" />
            <stop offset="100%" stopColor="#0F243A" />
          </linearGradient>
          <linearGradient id="kavixRgbGlow" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#06B6D4" />
            <stop offset="35%" stopColor="#3B82F6" />
            <stop offset="70%" stopColor="#FFF700" />
            <stop offset="100%" stopColor="#FF4500" />
          </linearGradient>
          <filter id="kavixGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Base Ambient Underglow */}
        <ellipse cx="300" cy="405" rx="250" ry="25" fill="#06B6D4" opacity="0.25" filter="url(#kavixGlow)" />

        {/* 1. Open Screen Lid (Angled back) */}
        <g id="kavix-screen-lid">
          {/* Outer Lid Frame - Cyber White */}
          <polygon
            points="110,70 490,70 515,260 85,260"
            fill="url(#kavixChassis)"
            stroke="#94A3B8"
            strokeWidth="1.5"
          />
          {/* Inner Screen Bezel - Obsidian Graphite */}
          <polygon
            points="122,82 478,82 498,252 102,252"
            fill="#090D16"
          />
          {/* Active Display Panel */}
          <polygon
            points="126,86 474,86 494,248 106,248"
            fill="url(#kavixScreen)"
          />

          {/* Screen Content: Tactical HUD & Grid */}
          <path d="M140,110 L460,110 M140,230 L460,230" stroke="#06B6D4" strokeWidth="0.75" opacity="0.3" strokeDasharray="6 4" />
          <path d="M220,90 L200,245 M380,90 L400,245" stroke="#3B82F6" strokeWidth="0.75" opacity="0.25" />
          <circle cx="300" cy="165" r="45" stroke="#FFF700" strokeWidth="1" opacity="0.6" strokeDasharray="8 4" />
          <circle cx="300" cy="165" r="28" stroke="#06B6D4" strokeWidth="1.5" opacity="0.8" />
          
          {/* Screen Branding & Status */}
          <text x="300" y="169" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontFamily="monospace" letterSpacing="3" fontWeight="bold">
            144Hz • KAVIX 15
          </text>
          <text x="300" y="240" textAnchor="middle" fill="#94A3B8" fontSize="7" fontFamily="monospace" letterSpacing="4">
            IGNITEROGUE COMPUTING
          </text>

          {/* Top Webcam / Sensor Notch */}
          <rect x="290" y="74" width="20" height="4" rx="2" fill="#1E293B" />
          <circle cx="300" cy="76" r="1.5" fill="#06B6D4" />
        </g>

        {/* 2. Hinge Connector */}
        <polygon points="180,256 420,256 428,266 172,266" fill="#475569" stroke="#64748B" strokeWidth="1" />

        {/* 3. Base Deck / Chassis Base */}
        <g id="kavix-base-deck">
          {/* Main Lower Chassis Base - Cyber White Angular Body */}
          <polygon
            points="80,265 520,265 570,395 30,395"
            fill="url(#kavixChassis)"
            stroke="#94A3B8"
            strokeWidth="2"
          />
          {/* Front Bevel Lip */}
          <polygon
            points="30,395 570,395 560,405 40,405"
            fill="#CBD5E1"
            stroke="#94A3B8"
            strokeWidth="1"
          />

          {/* Keyboard Recessed Deck */}
          <polygon
            points="115,275 485,275 515,355 85,355"
            fill="url(#kavixKeyboardDeck)"
            stroke="#334155"
            strokeWidth="1.5"
          />

          {/* RGB Keyboard Glow Backplate */}
          <polygon
            points="120,278 480,278 510,352 90,352"
            fill="url(#kavixRgbGlow)"
            opacity="0.22"
            filter="url(#kavixGlow)"
          />

          {/* Keyboard Key Grid Rows (Perspective Lines) */}
          {/* Row 1 - Function Keys */}
          <path d="M128,284 L472,284" stroke="url(#kavixRgbGlow)" strokeWidth="3" strokeDasharray="14 3" opacity="0.9" />
          {/* Row 2 - Numbers */}
          <path d="M124,296 L476,296" stroke="url(#kavixRgbGlow)" strokeWidth="4.5" strokeDasharray="15 3.5" opacity="0.95" />
          {/* Row 3 - QWERTY */}
          <path d="M118,310 L482,310" stroke="url(#kavixRgbGlow)" strokeWidth="5.5" strokeDasharray="16 4" opacity="0.95" />
          {/* Row 4 - ASDF */}
          <path d="M112,326 L488,326" stroke="url(#kavixRgbGlow)" strokeWidth="6" strokeDasharray="17 4.5" opacity="0.95" />
          {/* Row 5 - ZXCV */}
          <path d="M104,342 L496,342" stroke="url(#kavixRgbGlow)" strokeWidth="6.5" strokeDasharray="18 5" opacity="0.9" />

          {/* WASD Highlight Accent (Cyber White with Cyan outline) */}
          <rect x="160" y="306" width="16" height="8" rx="1.5" fill="#FFFFFF" opacity="0.9" stroke="#06B6D4" strokeWidth="1" />
          <rect x="142" y="322" width="16" height="8" rx="1.5" fill="#FFFFFF" opacity="0.9" stroke="#06B6D4" strokeWidth="1" />
          <rect x="160" y="322" width="16" height="8" rx="1.5" fill="#FFFFFF" opacity="0.9" stroke="#06B6D4" strokeWidth="1" />
          <rect x="178" y="322" width="16" height="8" rx="1.5" fill="#FFFFFF" opacity="0.9" stroke="#06B6D4" strokeWidth="1" />

          {/* Precision Glass Trackpad */}
          <polygon
            points="235,362 365,362 372,392 228,392"
            fill="#F1F5F9"
            stroke="#94A3B8"
            strokeWidth="1.5"
          />
          {/* Trackpad Border Subtle Cyan Illumination */}
          <polygon
            points="237,364 363,364 370,390 230,390"
            fill="none"
            stroke="#06B6D4"
            strokeWidth="0.8"
            opacity="0.6"
          />

          {/* Front RGB Light Bar Strip */}
          <path d="M80,402 L520,402" stroke="url(#kavixRgbGlow)" strokeWidth="2.5" strokeLinecap="round" filter="url(#kavixGlow)" />
          <path d="M80,402 L520,402" stroke="#FFFFFF" strokeWidth="1" strokeLinecap="round" opacity="0.8" />

          {/* Dual-Fan Side Exhaust Vents */}
          <path d="M45,340 L65,385 M555,340 L535,385" stroke="#475569" strokeWidth="2" strokeDasharray="4 3" />
        </g>
      </svg>
    );
  }

  if (model === "drakx") {
    // DRAKX 16: Crimson Blue colorway with glowing RGB keyboard & dual-tone midnight chassis
    return (
      <svg
        viewBox="0 0 600 450"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`w-full h-full select-none ${className}`}
      >
        <defs>
          <linearGradient id="drakxChassis" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1E1B4B" />
            <stop offset="50%" stopColor="#0F172A" />
            <stop offset="100%" stopColor="#18181B" />
          </linearGradient>
          <linearGradient id="drakxCrimsonBlue" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#EF4444" />
            <stop offset="40%" stopColor="#DC2626" />
            <stop offset="60%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#06B6D4" />
          </linearGradient>
          <linearGradient id="drakxScreen" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0B0F19" />
            <stop offset="40%" stopColor="#111827" />
            <stop offset="100%" stopColor="#1E1B4B" />
          </linearGradient>
          <filter id="drakxGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="9" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Ambient Crimson & Blue Aura */}
        <ellipse cx="300" cy="405" rx="260" ry="26" fill="#DC2626" opacity="0.3" filter="url(#drakxGlow)" />
        <ellipse cx="300" cy="405" rx="200" ry="20" fill="#2563EB" opacity="0.3" filter="url(#drakxGlow)" />

        {/* 1. Open Screen Lid */}
        <g id="drakx-screen-lid">
          {/* Outer Lid Frame - Crimson Blue Duotone Trim */}
          <polygon
            points="105,65 495,65 520,258 80,258"
            fill="url(#drakxChassis)"
            stroke="#3B82F6"
            strokeWidth="1.5"
          />
          {/* Crimson Chamfer Accents on Lid Ears */}
          <polygon points="105,65 140,65 125,120 95,120" fill="#EF4444" opacity="0.8" />
          <polygon points="495,65 460,65 475,120 505,120" fill="#2563EB" opacity="0.8" />

          {/* Inner Screen Bezel */}
          <polygon
            points="116,77 484,77 504,250 96,250"
            fill="#050811"
          />
          {/* Active Display Panel (16" 240Hz QHD) */}
          <polygon
            points="120,81 480,81 500,246 100,246"
            fill="url(#drakxScreen)"
          />

          {/* Screen Content: High-Octane Gaming Visuals */}
          <path d="M130,105 L470,105 M130,225 L470,225" stroke="#EF4444" strokeWidth="0.8" opacity="0.4" strokeDasharray="8 6" />
          <path d="M120,81 L300,165 L500,81" stroke="#2563EB" strokeWidth="1" opacity="0.3" />
          <circle cx="300" cy="160" r="42" stroke="url(#drakxCrimsonBlue)" strokeWidth="1.5" strokeDasharray="12 4" />
          
          <text x="300" y="164" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontFamily="monospace" letterSpacing="3" fontWeight="bold">
            240Hz • DRAKX 16
          </text>
          <text x="300" y="180" textAnchor="middle" fill="#38BDF8" fontSize="7" fontFamily="monospace" letterSpacing="4">
            QHD VAPOR CHAMBER
          </text>
          <text x="300" y="238" textAnchor="middle" fill="#94A3B8" fontSize="7" fontFamily="monospace" letterSpacing="3">
            IGNITEROGUE COMPUTING
          </text>

          {/* Sensor Array */}
          <rect x="288" y="69" width="24" height="4" rx="2" fill="#020617" />
          <circle cx="300" cy="71" r="1.5" fill="#EF4444" />
        </g>

        {/* 2. Reinforced Hinge */}
        <polygon points="175,254 425,254 435,265 165,265" fill="#1E293B" stroke="#EF4444" strokeWidth="1" />

        {/* 3. Base Deck */}
        <g id="drakx-base-deck">
          {/* Main Chassis Base */}
          <polygon
            points="75,264 525,264 575,396 25,396"
            fill="url(#drakxChassis)"
            stroke="#1E293B"
            strokeWidth="2"
          />
          {/* Side Crimson Slash Accents */}
          <polygon points="25,396 65,396 110,264 75,264" fill="#EF4444" opacity="0.35" />
          <polygon points="575,396 535,396 490,264 525,264" fill="#2563EB" opacity="0.35" />

          {/* Keyboard Recessed Deck */}
          <polygon
            points="110,274 490,274 520,356 80,356"
            fill="#050811"
            stroke="#1E1B4B"
            strokeWidth="1.5"
          />

          {/* RGB Keyboard Backglow (Crimson Red left, Electric Blue right) */}
          <polygon
            points="114,277 486,277 516,353 84,353"
            fill="url(#drakxCrimsonBlue)"
            opacity="0.3"
            filter="url(#drakxGlow)"
          />

          {/* Key Rows */}
          <path d="M122,283 L478,283" stroke="url(#drakxCrimsonBlue)" strokeWidth="3.2" strokeDasharray="14 3.5" opacity="0.95" />
          <path d="M118,295 L482,295" stroke="url(#drakxCrimsonBlue)" strokeWidth="4.8" strokeDasharray="15 4" opacity="0.95" />
          <path d="M112,309 L488,309" stroke="url(#drakxCrimsonBlue)" strokeWidth="5.5" strokeDasharray="16 4.5" opacity="0.95" />
          <path d="M106,325 L494,325" stroke="url(#drakxCrimsonBlue)" strokeWidth="6.2" strokeDasharray="17 5" opacity="0.95" />
          <path d="M98,342 L502,342" stroke="url(#drakxCrimsonBlue)" strokeWidth="6.8" strokeDasharray="18 5.5" opacity="0.95" />

          {/* WASD High-Visibility Crimson Caps */}
          <rect x="154" y="305" width="16" height="8" rx="1.5" fill="#EF4444" stroke="#FFF" strokeWidth="0.8" />
          <rect x="136" y="321" width="16" height="8" rx="1.5" fill="#EF4444" stroke="#FFF" strokeWidth="0.8" />
          <rect x="154" y="321" width="16" height="8" rx="1.5" fill="#EF4444" stroke="#FFF" strokeWidth="0.8" />
          <rect x="172" y="321" width="16" height="8" rx="1.5" fill="#EF4444" stroke="#FFF" strokeWidth="0.8" />

          {/* Trackpad with Crimson Border */}
          <polygon
            points="230,364 370,364 378,393 222,393"
            fill="#0F172A"
            stroke="#EF4444"
            strokeWidth="1.2"
          />

          {/* Dual-Tone Front LED Lightbar */}
          <path d="M70,402 L530,402" stroke="url(#drakxCrimsonBlue)" strokeWidth="3" strokeLinecap="round" filter="url(#drakxGlow)" />
          <path d="M70,402 L530,402" stroke="#FFFFFF" strokeWidth="0.8" opacity="0.7" />
        </g>
      </svg>
    );
  }

  // ZORVEX 17: Matte Obsidian Flagship colorway with Gold/Orange fiery RGB keyboard & liquid cooling armor
  return (
    <svg
      viewBox="0 0 600 450"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-full h-full select-none ${className}`}
    >
      <defs>
        <linearGradient id="zorvexChassis" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1E1E24" />
          <stop offset="40%" stopColor="#121216" />
          <stop offset="100%" stopColor="#08080A" />
        </linearGradient>
        <linearGradient id="zorvexGoldFlame" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FF4500" />
          <stop offset="35%" stopColor="#FF8C00" />
          <stop offset="70%" stopColor="#FFF700" />
          <stop offset="100%" stopColor="#FF3300" />
        </linearGradient>
        <linearGradient id="zorvexScreen" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#070709" />
          <stop offset="40%" stopColor="#140C06" />
          <stop offset="100%" stopColor="#050505" />
        </linearGradient>
        <filter id="zorvexGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="10" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* Fiery Solar Aura & Underglow */}
      <ellipse cx="300" cy="405" rx="270" ry="28" fill="#FF4500" opacity="0.35" filter="url(#zorvexGlow)" />
      <ellipse cx="300" cy="405" rx="210" ry="22" fill="#FFF700" opacity="0.3" filter="url(#zorvexGlow)" />

      {/* 1. Open Screen Lid (17" Flagship) */}
      <g id="zorvex-screen-lid">
        {/* Outer Lid Frame - Matte Obsidian with Gold Angular Cuts */}
        <polygon
          points="100,55 500,55 525,255 75,255"
          fill="url(#zorvexChassis)"
          stroke="#333333"
          strokeWidth="2"
        />
        {/* Aggressive Angular Armor Chamfers */}
        <polygon points="100,55 135,55 120,110 85,110" fill="#222" stroke="#FFF700" strokeWidth="0.8" opacity="0.6" />
        <polygon points="500,55 465,55 480,110 515,110" fill="#222" stroke="#FF4500" strokeWidth="0.8" opacity="0.6" />

        {/* Inner Screen Bezel */}
        <polygon
          points="110,68 490,68 512,248 88,248"
          fill="#050507"
        />
        {/* Active Mini-LED 360Hz Display Panel */}
        <polygon
          points="114,72 486,72 508,244 92,244"
          fill="url(#zorvexScreen)"
        />

        {/* Sudarshan Chakra Watermark on Screen */}
        <circle cx="300" cy="155" r="48" stroke="#FFF700" strokeWidth="1.2" opacity="0.5" strokeDasharray="14 6" />
        <circle cx="300" cy="155" r="32" stroke="#FF4500" strokeWidth="1.5" opacity="0.7" />
        <circle cx="300" cy="155" r="12" fill="#FFF700" opacity="0.8" filter="url(#zorvexGlow)" />

        {/* Screen Typography */}
        <text x="300" y="160" textAnchor="middle" fill="#000000" fontSize="7.5" fontFamily="monospace" fontWeight="900">
          ZORVEX
        </text>
        <text x="300" y="125" textAnchor="middle" fill="#FFF700" fontSize="11" fontFamily="monospace" letterSpacing="4" fontWeight="bold">
          ZORVEX 17 • 360Hz
        </text>
        <text x="300" y="215" textAnchor="middle" fill="#FF8C00" fontSize="8" fontFamily="monospace" letterSpacing="3">
          LIQUID COOLED • RTX 5090
        </text>
        <text x="300" y="238" textAnchor="middle" fill="#888888" fontSize="7" fontFamily="monospace" letterSpacing="4">
          IGNITEROGUE COMPUTING
        </text>

        {/* Top Dual Microphones & IR Camera */}
        <rect x="285" y="60" width="30" height="5" rx="2" fill="#000000" stroke="#FF8C00" strokeWidth="0.5" />
        <circle cx="300" cy="62.5" r="1.5" fill="#FFF700" />
      </g>

      {/* 2. Armored Modular Hinges */}
      <polygon points="160,250 440,250 450,264 150,264" fill="#141416" stroke="#FFF700" strokeWidth="1" />
      {/* Liquid-Cooling Quick-Disconnect Port Indication behind Hinge */}
      <rect x="270" y="252" width="60" height="8" rx="2" fill="#FF4500" opacity="0.7" filter="url(#zorvexGlow)" />

      {/* 3. Base Deck (Matte Obsidian Armor) */}
      <g id="zorvex-base-deck">
        {/* Main Lower Chassis Base */}
        <polygon
          points="70,262 530,262 580,398 20,398"
          fill="url(#zorvexChassis)"
          stroke="#262626"
          strokeWidth="2.5"
        />
        {/* Gold & Solar Orange Armor Insets */}
        <polygon points="20,398 65,398 105,262 70,262" fill="#18181B" stroke="#FF4500" strokeWidth="0.75" />
        <polygon points="580,398 535,398 495,262 530,262" fill="#18181B" stroke="#FFF700" strokeWidth="0.75" />

        {/* Keyboard Recessed Deck */}
        <polygon
          points="105,272 495,272 525,358 75,358"
          fill="#0A0A0C"
          stroke="#222"
          strokeWidth="1.5"
        />

        {/* Burning Solar RGB Keyboard Backglow */}
        <polygon
          points="108,275 492,275 522,355 78,355"
          fill="url(#zorvexGoldFlame)"
          opacity="0.32"
          filter="url(#zorvexGlow)"
        />

        {/* Key Rows with Fiery Solar Glow */}
        <path d="M116,282 L484,282" stroke="url(#zorvexGoldFlame)" strokeWidth="3.4" strokeDasharray="14 3.5" opacity="0.95" />
        <path d="M112,294 L488,294" stroke="url(#zorvexGoldFlame)" strokeWidth="5" strokeDasharray="15 4" opacity="0.95" />
        <path d="M106,308 L494,308" stroke="url(#zorvexGoldFlame)" strokeWidth="5.8" strokeDasharray="16 4.5" opacity="0.95" />
        <path d="M100,324 L500,324" stroke="url(#zorvexGoldFlame)" strokeWidth="6.5" strokeDasharray="17 5" opacity="0.95" />
        <path d="M92,342 L508,342" stroke="url(#zorvexGoldFlame)" strokeWidth="7" strokeDasharray="18 5.5" opacity="0.95" />

        {/* WASD Fiery Gold Caps */}
        <rect x="148" y="304" width="16" height="8" rx="1.5" fill="#FFF700" stroke="#FF4500" strokeWidth="1" />
        <rect x="130" y="320" width="16" height="8" rx="1.5" fill="#FFF700" stroke="#FF4500" strokeWidth="1" />
        <rect x="148" y="320" width="16" height="8" rx="1.5" fill="#FFF700" stroke="#FF4500" strokeWidth="1" />
        <rect x="166" y="320" width="16" height="8" rx="1.5" fill="#FFF700" stroke="#FF4500" strokeWidth="1" />

        {/* Oversized Glass Trackpad */}
        <polygon
          points="225,364 375,364 384,394 216,394"
          fill="#111115"
          stroke="#FF8C00"
          strokeWidth="1.2"
        />
        <line x1="300" y1="384" x2="300" y2="394" stroke="#FFF700" strokeWidth="1" opacity="0.8" />

        {/* Fiery Front Lightbar Edge */}
        <path d="M60,404 L540,404" stroke="url(#zorvexGoldFlame)" strokeWidth="3.5" strokeLinecap="round" filter="url(#zorvexGlow)" />
        <path d="M60,404 L540,404" stroke="#FFF700" strokeWidth="1" strokeLinecap="round" opacity="0.9" />

        {/* Aggressive Side Exhaust Vents */}
        <path d="M38,335 L58,385 M562,335 L542,385" stroke="#FF4500" strokeWidth="2.5" strokeDasharray="4 3" filter="url(#zorvexGlow)" />
      </g>
    </svg>
  );
}
