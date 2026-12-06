import React, { useState, useEffect } from "react";
import { X, Check, Shield, Cpu, HardDrive, Palette, ArrowRight, RotateCcw } from "lucide-react";
import {
  LAPTOP_MODELS,
  MODELS_BY_ID,
  RGB_PRESETS,
  ModelId,
  formatINR,
} from "../data/models";
import { LaptopIllustration } from "./LaptopIllustration";
import { playIgnitionSound } from "../utils/audio";

export interface SavedReservation {
  ticketId: string;
  modelId: ModelId;
  modelName: string;
  ramLabel: string;
  storageLabel: string;
  rgbLabel: string;
  warrantyLabel: string;
  totalPrice: number;
  buyerName: string;
  buyerEmail: string;
  pincode: string;
  createdAt: string;
}

interface EnlistConfiguratorModalProps {
  isOpen: boolean;
  initialModelId: ModelId;
  onClose: () => void;
}

const STORAGE_KEY = "igniterogue_enlist_reservations";

function getIndianHubEstimate(pincode: string): string {
  if (!/^\d{6}$/.test(pincode)) return "";
  const firstDigit = pincode[0];
  if (firstDigit === "5") return "Bengaluru Hub · 24–48 hr express dispatch";
  if (firstDigit === "1") return "Delhi NCR Hub · 24–48 hr express dispatch";
  if (firstDigit === "4") return "Mumbai / Pune Hub · 48 hr courier dispatch";
  if (firstDigit === "6") return "Chennai / Kochi Hub · 48–72 hr dispatch";
  if (firstDigit === "7") return "Kolkata / East Hub · 48–72 hr dispatch";
  return "Pan-India Express Air · 3–4 day insured delivery";
}

export default function EnlistConfiguratorModal({
  isOpen,
  initialModelId,
  onClose,
}: EnlistConfiguratorModalProps) {
  const [selectedModelId, setSelectedModelId] = useState<ModelId>(initialModelId);
  const [ramId, setRamId] = useState<string>("");
  const [storageId, setStorageId] = useState<string>("");
  const [rgbId, setRgbId] = useState<string>(RGB_PRESETS[0].id);
  const [warrantyId, setWarrantyId] = useState<string>("");
  const [imgError, setImgError] = useState<boolean>(false);

  const [buyerName, setBuyerName] = useState("");
  const [buyerEmail, setBuyerEmail] = useState("");
  const [pincode, setPincode] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmedTicket, setConfirmedTicket] = useState<SavedReservation | null>(null);
  const [savedHistory, setSavedHistory] = useState<SavedReservation[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setSavedHistory(parsed);
      }
    } catch {
      // ignore storage access issues
    }
  }, []);

  useEffect(() => {
    if (isOpen) {
      setSelectedModelId(initialModelId);
      setConfirmedTicket(null);
      setFormError(null);
      setImgError(false);
    }
  }, [isOpen, initialModelId]);

  const model = MODELS_BY_ID[selectedModelId];

  useEffect(() => {
    setRamId(model.ramOptions[0].id);
    setStorageId(model.storageOptions[0].id);
    setWarrantyId(model.warrantyOptions[0].id);
    setImgError(false);
    setFormError(null);
  }, [model]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const selectedRam = model.ramOptions.find((o) => o.id === ramId) ?? model.ramOptions[0];
  const selectedStorage = model.storageOptions.find((o) => o.id === storageId) ?? model.storageOptions[0];
  const selectedRgb = RGB_PRESETS.find((r) => r.id === rgbId) ?? RGB_PRESETS[0];
  const selectedWarranty = model.warrantyOptions.find((o) => o.id === warrantyId) ?? model.warrantyOptions[0];

  const upgradeTotal =
    selectedRam.priceDelta + selectedStorage.priceDelta + selectedWarranty.priceDelta;
  const totalPrice = model.basePrice + upgradeTotal;
  const emiPerMonth = Math.round(totalPrice / 12);
  const isUnmodifiedApex = model.id === "zorvex" && upgradeTotal === 0;
  const formattedTotal = isUnmodifiedApex ? model.basePriceDisplay : formatINR(totalPrice);
  const hubHint = getIndianHubEstimate(pincode);

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = buyerName.trim();
    const trimmedEmail = buyerEmail.trim();
    const trimmedPin = pincode.trim();

    if (trimmedName.length < 2) {
      setFormError("Please enter your full name (at least 2 characters).");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError("Please enter a valid email address for your build sheet.");
      return;
    }
    if (!/^\d{6}$/.test(trimmedPin)) {
      setFormError("Please enter a valid 6-digit Indian pincode.");
      return;
    }

    setFormError(null);
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const ticket: SavedReservation = {
      ticketId: `IR-${model.id.toUpperCase()}-${randomCode}`,
      modelId: model.id,
      modelName: model.name,
      ramLabel: selectedRam.label,
      storageLabel: selectedStorage.label,
      rgbLabel: selectedRgb.label,
      warrantyLabel: selectedWarranty.label,
      totalPrice,
      buyerName: trimmedName,
      buyerEmail: trimmedEmail,
      pincode: trimmedPin,
      createdAt: new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
    };

    const updatedHistory = [ticket, ...savedHistory].slice(0, 5);
    setSavedHistory(updatedHistory);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedHistory));
    } catch {
      // ignore storage errors
    }

    setConfirmedTicket(ticket);
    playIgnitionSound().catch(() => {});
  };

  const handleResetBuild = () => {
    setRamId(model.ramOptions[0].id);
    setStorageId(model.storageOptions[0].id);
    setRgbId(RGB_PRESETS[0].id);
    setWarrantyId(model.warrantyOptions[0].id);
    setConfirmedTicket(null);
    setFormError(null);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-end bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="configurator-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl h-full bg-[#0D0D0F] border-l border-white/10 flex flex-col shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between gap-4 bg-[#121215] shrink-0">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-white/50">
              IGNITEROGUE COMPUTING · Unit Configurator
            </p>
            <h2
              id="configurator-title"
              className="font-display text-xl sm:text-2xl font-black text-white tracking-tight"
            >
              {model.name}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close configurator"
            className="w-10 h-10 rounded-md border border-white/15 bg-white/5 text-white/80 hover:text-sun-yellow hover:border-sun-yellow/40 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-sun-yellow"
          >
            <X size={18} />
          </button>
        </div>

        {/* Model Switcher Tabs */}
        <div className="px-6 py-3 border-b border-white/10 bg-[#0A0A0C] flex items-center gap-2 shrink-0">
          {LAPTOP_MODELS.map((m) => {
            const active = m.id === selectedModelId;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setSelectedModelId(m.id)}
                className={`flex-1 py-2.5 px-3 rounded-md font-display text-xs uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap truncate focus-visible:outline-2 focus-visible:outline-sun-yellow ${
                  active
                    ? "bg-sun-yellow text-rogue-black font-bold"
                    : "bg-white/5 text-white/70 hover:text-white hover:bg-white/10 border border-white/10"
                }`}
              >
                {m.name}
              </button>
            );
          })}
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-8">
          {confirmedTicket ? (
            <div className="space-y-6">
              <div className="rounded-lg border border-sun-yellow/40 bg-[#141418] p-6 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-md bg-sun-yellow text-rogue-black flex items-center justify-center shrink-0">
                    <Check size={20} strokeWidth={3} />
                  </div>
                  <div>
                    <p className="font-mono text-xs text-sun-yellow uppercase tracking-wider">
                      Reservation Confirmed
                    </p>
                    <h3 className="font-display text-xl font-bold text-white">
                      Build Ticket {confirmedTicket.ticketId}
                    </h3>
                  </div>
                </div>

                <p className="text-sm text-white/75 leading-relaxed">
                  Your {confirmedTicket.modelName} build has been logged for{" "}
                  <span className="text-white font-medium">{confirmedTicket.buyerName}</span> (
                  {confirmedTicket.buyerEmail}). Dispatch estimate:{" "}
                  <span className="text-sun-yellow">
                    {getIndianHubEstimate(confirmedTicket.pincode)}
                  </span>
                  .
                </p>

                <div className="border-t border-white/10 pt-4 grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-white/50 block">Memory</span>
                    <span className="font-mono text-white font-medium">
                      {confirmedTicket.ramLabel}
                    </span>
                  </div>
                  <div>
                    <span className="text-white/50 block">Storage</span>
                    <span className="font-mono text-white font-medium">
                      {confirmedTicket.storageLabel}
                    </span>
                  </div>
                  <div>
                    <span className="text-white/50 block">RGB Lighting</span>
                    <span className="font-mono text-white font-medium">
                      {confirmedTicket.rgbLabel}
                    </span>
                  </div>
                  <div>
                    <span className="text-white/50 block">Protection</span>
                    <span className="font-mono text-white font-medium">
                      {confirmedTicket.warrantyLabel}
                    </span>
                  </div>
                </div>

                <div className="border-t border-white/10 pt-4 flex items-center justify-between">
                  <span className="text-xs text-white/60 uppercase tracking-wider">
                    Configured Total
                  </span>
                  <span className="font-display text-xl font-black text-sun-yellow tabular-nums">
                    {formatINR(confirmedTicket.totalPrice)}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleResetBuild}
                  className="px-5 py-3 rounded-md border border-white/15 bg-white/5 text-white hover:border-sun-yellow/50 hover:text-sun-yellow font-display text-xs uppercase tracking-wider transition-colors cursor-pointer flex items-center gap-2"
                >
                  <RotateCcw size={14} />
                  <span>Configure Another Build</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-6 py-3 rounded-md bg-sun-yellow text-rogue-black font-display text-xs uppercase tracking-wider font-bold hover:bg-white transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Visual Summary Header */}
              <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 items-center bg-[#141418] border border-white/10 rounded-lg p-4">
                <div className="sm:col-span-2 aspect-[4/3] rounded overflow-hidden bg-black/50 border border-white/10 relative flex items-center justify-center">
                  {imgError ? (
                    <div className="w-full h-full p-2">
                      <LaptopIllustration model={model.id} />
                    </div>
                  ) : (
                    <img
                      src={model.image}
                      alt={model.name}
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
                <div className="sm:col-span-3 space-y-2">
                  <div className="text-xs font-mono text-white/60">
                    {model.tier} · {model.colorway}
                  </div>
                  <p className="text-sm font-medium text-sun-yellow">{model.tagline}</p>
                  <div className="grid grid-cols-1 gap-1 pt-1 text-xs text-white/75">
                    {model.specs.slice(0, 3).map((s) => (
                      <div key={s.label} className="flex justify-between gap-2">
                        <span className="text-white/45">{s.label}</span>
                        <span className="font-mono text-right">{s.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* 1. Memory Selection */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 font-display text-xs uppercase tracking-wider text-white font-bold">
                    <Cpu size={14} className="text-sun-yellow" />
                    <span>01. Memory (RAM)</span>
                  </label>
                  <span className="text-xs font-mono text-white/50">DDR5 High-Bandwidth</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {model.ramOptions.map((opt) => {
                    const active = opt.id === selectedRam.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setRamId(opt.id)}
                        className={`p-3.5 rounded-md border text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-sun-yellow ${
                          active
                            ? "border-sun-yellow bg-sun-yellow/10"
                            : "border-white/10 bg-[#141418] hover:border-white/25"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="font-display text-sm font-bold text-white">
                            {opt.label}
                          </span>
                          {active && <Check size={14} className="text-sun-yellow shrink-0" />}
                        </div>
                        <p className="text-[11px] text-white/55 mb-2">{opt.detail}</p>
                        <div className="font-mono text-xs font-semibold tabular-nums text-sun-yellow">
                          {opt.priceDelta === 0 ? "Included" : `+${formatINR(opt.priceDelta)}`}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Storage Selection */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 font-display text-xs uppercase tracking-wider text-white font-bold">
                    <HardDrive size={14} className="text-sun-yellow" />
                    <span>02. Storage (NVMe SSD)</span>
                  </label>
                  <span className="text-xs font-mono text-white/50">Dual M.2 Slots</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {model.storageOptions.map((opt) => {
                    const active = opt.id === selectedStorage.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setStorageId(opt.id)}
                        className={`p-3.5 rounded-md border text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-sun-yellow ${
                          active
                            ? "border-sun-yellow bg-sun-yellow/10"
                            : "border-white/10 bg-[#141418] hover:border-white/25"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="font-display text-sm font-bold text-white">
                            {opt.label}
                          </span>
                          {active && <Check size={14} className="text-sun-yellow shrink-0" />}
                        </div>
                        <p className="text-[11px] text-white/55 mb-2">{opt.detail}</p>
                        <div className="font-mono text-xs font-semibold tabular-nums text-sun-yellow">
                          {opt.priceDelta === 0 ? "Included" : `+${formatINR(opt.priceDelta)}`}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3. RGB Ignition Preset */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 font-display text-xs uppercase tracking-wider text-white font-bold">
                    <Palette size={14} className="text-sun-yellow" />
                    <span>03. Default RGB Keyboard Preset</span>
                  </label>
                  <span className="text-xs font-mono text-white/50">Included</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {RGB_PRESETS.map((preset) => {
                    const active = preset.id === selectedRgb.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => setRgbId(preset.id)}
                        className={`p-3 rounded-md border text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-sun-yellow ${
                          active
                            ? "border-sun-yellow bg-sun-yellow/10"
                            : "border-white/10 bg-[#141418] hover:border-white/25"
                        }`}
                      >
                        <div className={`h-2 w-full rounded-sm bg-gradient-to-r ${preset.swatchClass} mb-2`} />
                        <div className="text-xs font-medium text-white truncate">
                          {preset.label}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 4. India Shield Protection */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 font-display text-xs uppercase tracking-wider text-white font-bold">
                    <Shield size={14} className="text-sun-yellow" />
                    <span>04. India Shield Service Plan</span>
                  </label>
                  <span className="text-xs font-mono text-white/50">Stocked Parts in India</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {model.warrantyOptions.map((opt) => {
                    const active = opt.id === selectedWarranty.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setWarrantyId(opt.id)}
                        className={`p-3.5 rounded-md border text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-sun-yellow ${
                          active
                            ? "border-sun-yellow bg-sun-yellow/10"
                            : "border-white/10 bg-[#141418] hover:border-white/25"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="font-display text-sm font-bold text-white">
                            {opt.label}
                          </span>
                          <span className="font-mono text-xs font-semibold tabular-nums text-sun-yellow">
                            {opt.priceDelta === 0 ? "Included" : `+${formatINR(opt.priceDelta)}`}
                          </span>
                        </div>
                        <p className="text-[11px] text-white/55">{opt.detail}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 5. Buyer Reservation Form */}
              <form id="enlist-reservation-form" onSubmit={handleConfirm} className="space-y-4 pt-2 border-t border-white/10">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-xs uppercase tracking-wider text-white font-bold">
                    05. Reserve Your Build
                  </h3>
                  <button
                    type="button"
                    onClick={handleResetBuild}
                    className="text-xs font-mono text-white/50 hover:text-sun-yellow transition-colors cursor-pointer"
                  >
                    Reset Options
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="enlist-name" className="block text-xs text-white/60 mb-1.5">
                      Full Name
                    </label>
                    <input
                      id="enlist-name"
                      type="text"
                      value={buyerName}
                      onChange={(e) => setBuyerName(e.target.value)}
                      placeholder="Aarav Sharma"
                      className="w-full px-3.5 py-2.5 rounded-md bg-[#141418] border border-white/15 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-sun-yellow"
                    />
                  </div>
                  <div>
                    <label htmlFor="enlist-email" className="block text-xs text-white/60 mb-1.5">
                      Email Address
                    </label>
                    <input
                      id="enlist-email"
                      type="email"
                      value={buyerEmail}
                      onChange={(e) => setBuyerEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 rounded-md bg-[#141418] border border-white/15 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-sun-yellow"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="enlist-pincode" className="block text-xs text-white/60 mb-1.5">
                    Delivery Pincode (India)
                  </label>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                    <input
                      id="enlist-pincode"
                      type="text"
                      inputMode="numeric"
                      maxLength={6}
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value.replace(/\D/g, ""))}
                      placeholder="560001"
                      className="w-full sm:w-44 px-3.5 py-2.5 rounded-md bg-[#141418] border border-white/15 text-sm font-mono tabular-nums text-white placeholder:text-white/30 focus:outline-none focus:border-sun-yellow"
                    />
                    {hubHint && (
                      <span className="text-xs font-mono text-sun-yellow">
                        {hubHint}
                      </span>
                    )}
                  </div>
                </div>

                {formError && (
                  <p role="alert" className="text-xs font-medium text-red-400 bg-red-500/10 border border-red-500/30 rounded px-3 py-2">
                    {formError}
                  </p>
                )}
              </form>

              {savedHistory.length > 0 && (
                <div className="pt-4 border-t border-white/10 space-y-2">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-white/45">
                    Recent Saved Reservations
                  </p>
                  <div className="space-y-2">
                    {savedHistory.slice(0, 2).map((item) => (
                      <div
                        key={item.ticketId}
                        className="flex items-center justify-between text-xs bg-[#141418] border border-white/10 rounded px-3 py-2"
                      >
                        <div className="truncate pr-3">
                          <span className="font-mono text-sun-yellow mr-2">{item.ticketId}</span>
                          <span className="text-white/80">
                            {item.modelName} · {item.ramLabel} · {item.storageLabel}
                          </span>
                        </div>
                        <span className="font-mono tabular-nums text-white shrink-0">
                          {formatINR(item.totalPrice)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Sticky Bottom Pricing & Confirmation Bar */}
        {!confirmedTicket && (
          <div className="px-6 py-4 border-t border-white/10 bg-[#121215] flex flex-col sm:flex-row sm:items-center justify-between gap-4 shrink-0">
            <div>
              <div className="flex items-baseline gap-2">
                <span className="font-display text-2xl font-black text-sun-yellow tabular-nums">
                  {formattedTotal}
                </span>
                <span className="text-xs font-mono text-white/55 tabular-nums">
                  or {formatINR(emiPerMonth)}/mo (12m No-Cost EMI)
                </span>
              </div>
              <div className="text-[11px] text-white/50 truncate max-w-sm">
                {model.name} · {selectedRam.label} · {selectedStorage.label}
              </div>
            </div>

            <button
              type="submit"
              form="enlist-reservation-form"
              className="bg-sun-yellow text-rogue-black px-6 py-3 rounded-sm font-display text-xs uppercase tracking-widest font-bold hover:bg-white transition-colors cursor-pointer flex items-center justify-center gap-2 shrink-0 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-white"
            >
              <span>Confirm Reservation</span>
              <ArrowRight size={15} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
