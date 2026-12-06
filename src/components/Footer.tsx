import { Twitter, Instagram, Github, Mail } from "lucide-react";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="bg-rogue-deep pt-20 pb-10 border-t border-white/5" id="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="lg:col-span-1">
            <Logo className="mb-6" />
            <p className="text-white/40 text-xs uppercase tracking-widest leading-6 mb-8">
              Born in India. Built for the underground. <br />
              India's first high-performance <br />
              gaming laptop brand.
            </p>
            <div className="flex gap-4">
              <a href="#" aria-label="Twitter" className="p-2 border border-white/10 rounded text-white/40 hover:border-sun-yellow hover:text-sun-yellow hover:shadow-[0_0_15px_rgba(255,247,0,0.2)] transition-all duration-300">
                <Twitter size={18} />
              </a>
              <a href="#" aria-label="Instagram" className="p-2 border border-white/10 rounded text-white/40 hover:border-sun-orange hover:text-sun-orange hover:shadow-[0_0_15px_rgba(255,69,0,0.2)] transition-all duration-300">
                <Instagram size={18} />
              </a>
              <a href="#" aria-label="Github" className="p-2 border border-white/10 rounded text-white/40 hover:border-white hover:text-white hover:shadow-[0_0_15px_rgba(255,255,255,0.1)] transition-all duration-300">
                <Github size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display text-xs uppercase tracking-[0.3em] font-bold mb-8 text-white">Arsenals</h4>
            <ul className="space-y-4 text-xs uppercase tracking-widest text-white/40">
              <li><a href="#product-kavix15" className="hover:text-sun-yellow hover:translate-x-1 inline-block transition-all duration-300">KAVIX 15</a></li>
              <li><a href="#product-drakx16" className="hover:text-sun-yellow hover:translate-x-1 inline-block transition-all duration-300">DRAKX 16</a></li>
              <li><a href="#product-zorvex17" className="hover:text-sun-yellow hover:translate-x-1 inline-block transition-all duration-300">ZORVEX 17</a></li>
              <li><a href="#products" className="hover:text-sun-yellow hover:translate-x-1 inline-block transition-all duration-300">Custom Engineering</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-xs uppercase tracking-[0.3em] font-bold mb-8 text-white">Intel</h4>
            <ul className="space-y-4 text-xs uppercase tracking-widest text-white/40">
              <li><a href="#brand" className="hover:text-sun-yellow hover:translate-x-1 inline-block transition-all duration-300">Brand Story</a></li>
              <li><a href="#indian-conditions" className="hover:text-sun-yellow hover:translate-x-1 inline-block transition-all duration-300">Liquid Tech</a></li>
              <li><a href="#indian-conditions" className="hover:text-sun-yellow hover:translate-x-1 inline-block transition-all duration-300">Support Base</a></li>
              <li><a href="#indian-conditions" className="hover:text-sun-yellow hover:translate-x-1 inline-block transition-all duration-300">Built for India</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-xs uppercase tracking-[0.3em] font-bold mb-8 text-white">Secure Contact</h4>
            <div className="flex items-center gap-3 text-xs tracking-wider text-white/70 mb-4">
              <Mail size={16} className="text-sun-orange animate-burn-red shrink-0" />
              <span className="font-mono">contact@igniteroguecomputing.com</span>
            </div>
            <div className="mt-8">
              <div className="text-[10px] uppercase tracking-[0.3em] text-white/40 mb-2">Tactical Base</div>
              <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-widest text-sun-yellow/90 font-mono">
                <span className="w-1.5 h-1.5 bg-sun-yellow rounded-full animate-ping" />
                Bengaluru • NCR Hardware Labs
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 gap-4">
          <div className="text-[10px] uppercase tracking-[0.4em] text-white/40 font-mono">
            © 2026 IGNITEROGUE COMPUTING. All Rights Reserved.
          </div>
          <div className="flex gap-8 text-[10px] uppercase tracking-widest text-white/40">
            <a href="#indian-conditions" className="hover:text-sun-yellow transition-all duration-300">48-Hr Service SLA</a>
            <a href="#" className="hover:text-sun-yellow transition-all duration-300">Privacy Protocol</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
