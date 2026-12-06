import { useEffect, useRef, useState } from "react";
import { Play, Square, Activity, Volume2 } from "lucide-react";
import { 
  getAudioData, 
  subscribeAudioState, 
  playIgnitionSound, 
  stopIgnitionSound,
  isIgnitionSoundPlaying 
} from "../utils/audio";

interface AudioVisualizerProps {
  className?: string;
}

export default function AudioVisualizer({ className = "" }: AudioVisualizerProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [ampDisplay, setAmpDisplay] = useState(0);
  const [bassDisplay, setBassDisplay] = useState(0);
  const [midDisplay, setMidDisplay] = useState(0);
  const [highDisplay, setHighDisplay] = useState(0);

  // Peak hold data for equalizer bars (pre-allocated to avoid GC churn)
  const numBars = 24;
  const peakValuesRef = useRef<Float32Array>(new Float32Array(numBars));
  const peakHoldTimesRef = useRef<Float64Array>(new Float64Array(numBars));

  // Visibility & Intersection tracking for zero idle CPU when off-screen
  const isVisibleRef = useRef(true);
  const isTabActiveRef = useRef(true);

  useEffect(() => {
    const unsubscribe = subscribeAudioState((playing) => {
      setIsPlaying(playing);
      if (!playing) {
        // Reset CSS variables on stop
        const heroEl = document.getElementById("hero");
        if (heroEl) {
          heroEl.style.setProperty("--audio-amp", "0");
          heroEl.style.setProperty("--audio-bass", "0");
        }
      }
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    let animationFrameId: number;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    // Track intersection to stop drawing when scrolled out of view
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    // Track tab visibility
    const handleVisibility = () => {
      isTabActiveRef.current = !document.hidden;
    };
    document.addEventListener("visibilitychange", handleVisibility);

    // Responsive Canvas Resizing with devicePixelRatio clamping
    const handleResize = () => {
      if (!containerRef.current || !canvas) return;
      const rect = containerRef.current.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(200, Math.floor((rect.width - 24) * dpr));
      const h = Math.floor(34 * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    };

    handleResize();
    const resizeObserver = new ResizeObserver(handleResize);
    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    let idlePhase = 0;
    let lastUiTime = 0;
    const heroEl = document.getElementById("hero");

    const render = (timestamp: number) => {
      animationFrameId = requestAnimationFrame(render);

      // Skip render if off-screen or tab is backgrounded
      if (!isVisibleRef.current || !isTabActiveRef.current) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.width / dpr;
      const height = canvas.height / dpr;

      // Reset transform & scale for crisp high-DPI rendering
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Fetch live audio telemetry
      const { amplitude, bassEnergy, midEnergy, highEnergy, frequencyData, timeDomainData } = getAudioData();
      const active = isIgnitionSoundPlaying();

      // OPTIMIZATION: Update CSS variables directly on #hero without React re-render
      if (heroEl) {
        const effectiveAmp = active ? amplitude : 0;
        const effectiveBass = active ? bassEnergy : 0;
        heroEl.style.setProperty("--audio-amp", effectiveAmp.toFixed(3));
        heroEl.style.setProperty("--audio-bass", effectiveBass.toFixed(3));
      }

      // Throttle React UI metrics state to ~10fps (every 100ms) to eliminate React reconciliation overhead
      if (timestamp - lastUiTime > 100) {
        lastUiTime = timestamp;
        setAmpDisplay(active ? Math.round(amplitude * 100) : 0);
        setBassDisplay(active ? Math.round(bassEnergy * 100) : 0);
        setMidDisplay(active ? Math.round(midEnergy * 100) : 0);
        setHighDisplay(active ? Math.round(highEnergy * 100) : 0);
      }

      // Clear previous frame
      ctx.clearRect(0, 0, width, height);

      // Calculate bar geometry
      const barSpacing = 2.5;
      const totalSpacing = (numBars - 1) * barSpacing;
      const barWidth = Math.max(2, (width - totalSpacing) / numBars);

      idlePhase += 0.045;

      const peaks = peakValuesRef.current;
      const holdTimes = peakHoldTimesRef.current;

      // Draw Bars
      for (let i = 0; i < numBars; i++) {
        let barHeight = 2;

        if (active && frequencyData.length > 0) {
          const freqIndex = Math.min(
            frequencyData.length - 1,
            Math.floor(Math.pow(i / numBars, 1.3) * (frequencyData.length * 0.7))
          );
          const raw = frequencyData[freqIndex] || 0;
          barHeight = (raw / 255) * (height * 0.88);
        } else {
          // Minimal standby breathing line
          const wave = Math.sin(idlePhase + i * 0.35) * 0.5 + 0.5;
          barHeight = 2 + wave * 5;
        }

        barHeight = Math.max(2, barHeight);

        // Peak Hold & Gravity falloff
        if (barHeight >= peaks[i]) {
          peaks[i] = barHeight;
          holdTimes[i] = timestamp;
        } else {
          const elapsed = timestamp - holdTimes[i];
          if (elapsed > 100) {
            peaks[i] = Math.max(2, peaks[i] - 1.4);
          }
        }

        const x = i * (barWidth + barSpacing);
        const y = height - barHeight;

        // Gradient coloring
        const grad = ctx.createLinearGradient(x, height, x, y);
        if (active) {
          grad.addColorStop(0, "rgba(0, 191, 255, 0.75)");
          grad.addColorStop(0.5, "rgba(255, 247, 0, 0.9)");
          grad.addColorStop(1, "rgba(255, 69, 0, 1)");
        } else {
          grad.addColorStop(0, "rgba(255, 247, 0, 0.15)");
          grad.addColorStop(1, "rgba(255, 128, 0, 0.45)");
        }

        ctx.fillStyle = grad;
        ctx.fillRect(x, y, barWidth, barHeight);

        // Peak cap marker
        const peakY = height - peaks[i] - 1.5;
        ctx.fillStyle = active && peaks[i] > height * 0.65 ? "#FF4500" : "#FFF700";
        ctx.fillRect(x, Math.max(0, peakY), barWidth, 1.5);
      }

      // Compact Oscilloscope Line overlay
      if (active && timeDomainData.length > 0) {
        ctx.beginPath();
        ctx.strokeStyle = "rgba(255, 255, 255, 0.8)";
        ctx.lineWidth = 1;
        const sliceWidth = width / timeDomainData.length;
        let wx = 0;

        for (let j = 0; j < timeDomainData.length; j++) {
          const v = timeDomainData[j] / 128.0;
          const wy = (v * height) / 2;
          if (j === 0) ctx.moveTo(wx, wy);
          else ctx.lineTo(wx, wy);
          wx += sliceWidth;
        }
        ctx.stroke();
      }
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      observer.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  const handleToggleSound = async () => {
    if (isPlaying) {
      stopIgnitionSound();
    } else {
      await playIgnitionSound();
    }
  };

  return (
    <div
      id="hero-audio-visualizer"
      ref={containerRef}
      className={`rounded border border-sun-yellow/30 bg-rogue-deep/90 backdrop-blur-md px-3 py-2 shadow-[0_2px_15px_rgba(0,0,0,0.6)] transition-colors duration-200 ${
        isPlaying ? "border-sun-yellow shadow-[0_0_15px_rgba(255,247,0,0.2)]" : "hover:border-sun-yellow/50"
      } ${className}`}
    >
      {/* Compact Tactical HUD Header */}
      <div className="flex items-center justify-between gap-2 mb-1.5">
        {/* Left Status & Telemetry */}
        <div className="flex items-center gap-2 min-w-0">
          <span className="relative flex h-2 w-2 shrink-0">
            {isPlaying && (
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sun-yellow opacity-75" />
            )}
            <span
              className={`relative inline-flex rounded-full h-2 w-2 ${
                isPlaying ? "bg-sun-yellow" : "bg-white/30"
              }`}
            />
          </span>

          <span className="font-display text-[9px] uppercase tracking-widest font-bold text-white/90 flex items-center gap-1 truncate">
            <Activity size={10} className={isPlaying ? "text-sun-yellow animate-pulse" : "text-white/40"} />
            <span className="hidden sm:inline">IGNITION AUDIO</span>
            <span className="sm:hidden">AUDIO</span>
            <span className="text-white/30">//</span>
            <span className={isPlaying ? "text-sun-yellow" : "text-white/40"}>
              {isPlaying ? "ACTIVE" : "STANDBY"}
            </span>
          </span>

          {/* Inline Live Peak Meter */}
          <span className="font-mono text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-black/50 border border-white/10 text-white/70">
            PEAK: <span className={isPlaying ? "text-sun-yellow font-bold" : "text-white/40"}>{ampDisplay}%</span>
          </span>
        </div>

        {/* Right Section: Inline Mini EQ Bands & Test Button */}
        <div className="flex items-center gap-2 shrink-0">
          {/* 3 Inline Micro Bands: Bass, Mid, Hi */}
          <div className="hidden sm:flex items-center gap-1.5 font-mono text-[8px] text-white/40">
            <span className="flex items-center gap-0.5">
              <span>B</span>
              <span className="w-4 h-1.5 bg-black/60 rounded-xs overflow-hidden inline-block align-middle border border-white/10">
                <span 
                  className="h-full bg-rogue-blue block transition-all duration-75" 
                  style={{ width: `${isPlaying ? bassDisplay : 0}%` }}
                />
              </span>
            </span>

            <span className="flex items-center gap-0.5">
              <span>M</span>
              <span className="w-4 h-1.5 bg-black/60 rounded-xs overflow-hidden inline-block align-middle border border-white/10">
                <span 
                  className="h-full bg-sun-yellow block transition-all duration-75" 
                  style={{ width: `${isPlaying ? midDisplay : 0}%` }}
                />
              </span>
            </span>

            <span className="flex items-center gap-0.5">
              <span>H</span>
              <span className="w-4 h-1.5 bg-black/60 rounded-xs overflow-hidden inline-block align-middle border border-white/10">
                <span 
                  className="h-full bg-pure-red block transition-all duration-75" 
                  style={{ width: `${isPlaying ? highDisplay : 0}%` }}
                />
              </span>
            </span>
          </div>

          {/* Compact Toggle Button */}
          <button
            onClick={handleToggleSound}
            id="visualizer-sound-toggle-btn"
            className={`flex items-center gap-1 px-2.5 py-1 rounded text-[9px] font-display uppercase tracking-wider font-bold transition-all cursor-pointer min-h-[28px] ${
              isPlaying
                ? "bg-pure-red/20 text-pure-red border border-pure-red/50 hover:bg-pure-red/30 shadow-[0_0_8px_rgba(255,0,0,0.3)]"
                : "bg-sun-yellow/15 text-sun-yellow border border-sun-yellow/40 hover:bg-sun-yellow hover:text-rogue-black shadow-[0_0_8px_rgba(255,247,0,0.2)]"
            }`}
            title={isPlaying ? "Stop Audio" : "Test Boot Audio"}
          >
            {isPlaying ? (
              <>
                <Square size={9} fill="currentColor" />
                <span>Stop</span>
              </>
            ) : (
              <>
                <Play size={9} fill="currentColor" />
                <span>Test</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Streamlined 34px Canvas Equalizer Bar */}
      <div className="relative w-full h-[34px] rounded bg-black/70 border border-white/5 overflow-hidden flex items-center">
        <canvas
          ref={canvasRef}
          className="w-full h-full block"
          style={{ width: "100%", height: "100%" }}
        />

        {/* Sub-label frequencies overlay */}
        <div className="absolute inset-x-1.5 bottom-0.5 flex justify-between pointer-events-none text-[7px] font-mono uppercase text-white/20 tracking-wider">
          <span>20Hz</span>
          <span>1kHz</span>
          <span>16kHz</span>
        </div>
      </div>
    </div>
  );
}
