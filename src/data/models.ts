import kavixImg from "../assets/images/kavix_15_1796105156885.jpg";
import drakxImg from "../assets/images/drakx_16_1796105156514.jpg";
import zorvexImg from "../assets/images/zorvex_17_1796105157461.jpg";

export type ModelId = "kavix" | "drakx" | "zorvex";

export interface SpecItem {
  label: "Display" | "GPU" | "CPU" | "RAM" | "Cooling";
  value: string;
}

export interface UpgradeOption {
  id: string;
  label: string;
  detail: string;
  priceDelta: number;
}

export interface RgbPreset {
  id: string;
  label: string;
  swatchClass: string;
}

export interface LaptopModel {
  id: ModelId;
  cardId: string;
  name: string;
  tagline: string;
  colorway: string;
  tier: string;
  basePrice: number;
  basePriceDisplay: string;
  image: string;
  heroSpecsSummary: string;
  specs: SpecItem[];
  ramOptions: UpgradeOption[];
  storageOptions: UpgradeOption[];
  warrantyOptions: UpgradeOption[];
}

export const RGB_PRESETS: RgbPreset[] = [
  { id: "solar-flame", label: "Solar Flame", swatchClass: "from-[#FFF700] to-[#FF4500]" },
  { id: "cyber-cyan", label: "Cyber Cyan", swatchClass: "from-[#06B6D4] to-[#3B82F6]" },
  { id: "crimson-dawn", label: "Crimson Dawn", swatchClass: "from-[#EF4444] to-[#2563EB]" },
  { id: "stealth-obsidian", label: "Stealth Obsidian", swatchClass: "from-[#52525B] to-[#18181B]" },
];

export const LAPTOP_MODELS: LaptopModel[] = [
  {
    id: "kavix",
    cardId: "kavix15",
    name: "KAVIX 15",
    tagline: "The Beginning of Power.",
    colorway: "Cyber White",
    tier: "Core Tactical",
    basePrice: 74990,
    basePriceDisplay: "₹74,990",
    image: kavixImg,
    heroSpecsSummary: "RTX 4050 · 144Hz FHD",
    specs: [
      { label: "Display", value: '15.6" FHD 144Hz' },
      { label: "GPU", value: "RTX 4050" },
      { label: "CPU", value: "Core i7 H-series" },
      { label: "RAM", value: "16GB DDR5" },
      { label: "Cooling", value: "Dual-fan + dust filter" },
    ],
    ramOptions: [
      { id: "16gb", label: "16GB DDR5", detail: "Dual-channel 5200MHz", priceDelta: 0 },
      { id: "32gb", label: "32GB DDR5", detail: "Dual-channel 5600MHz", priceDelta: 7500 },
      { id: "64gb", label: "64GB DDR5", detail: "Creator & Heavy Multitask", priceDelta: 18000 },
    ],
    storageOptions: [
      { id: "512gb", label: "512GB NVMe", detail: "PCIe Gen4 SSD (Base)", priceDelta: 0 },
      { id: "1tb", label: "1TB NVMe", detail: "PCIe Gen4 High-Speed", priceDelta: 4500 },
      { id: "2tb", label: "2TB NVMe", detail: "Dual-slot Gen4 Array", priceDelta: 11500 },
    ],
    warrantyOptions: [
      { id: "1yr", label: "1-Year Standard", detail: "48-hr Bengaluru/NCR hub turnaround", priceDelta: 0 },
      { id: "3yr", label: "3-Year India Shield", detail: "Doorstep pickup + surge cover", priceDelta: 6990 },
    ],
  },
  {
    id: "drakx",
    cardId: "drakx16",
    name: "DRAKX 16",
    tagline: "Engineered to Dominate.",
    colorway: "Crimson Blue",
    tier: "High-Caliber",
    basePrice: 120000,
    basePriceDisplay: "₹1,20,000",
    image: drakxImg,
    heroSpecsSummary: "RTX 5070 · 240Hz QHD",
    specs: [
      { label: "Display", value: '16" QHD 240Hz' },
      { label: "GPU", value: "RTX 5070" },
      { label: "CPU", value: "Core i9 HX-series" },
      { label: "RAM", value: "32GB DDR5" },
      { label: "Cooling", value: "Vapor chamber" },
    ],
    ramOptions: [
      { id: "32gb", label: "32GB DDR5", detail: "Dual-channel 5600MHz", priceDelta: 0 },
      { id: "64gb", label: "64GB DDR5", detail: "Extreme Esport & Render", priceDelta: 12000 },
      { id: "96gb", label: "96GB DDR5", detail: "Workstation Capacity", priceDelta: 24000 },
    ],
    storageOptions: [
      { id: "1tb", label: "1TB NVMe", detail: "PCIe Gen4 SSD (Base)", priceDelta: 0 },
      { id: "2tb", label: "2TB NVMe", detail: "PCIe Gen5 Flagship Drive", priceDelta: 8500 },
      { id: "4tb", label: "4TB NVMe", detail: "Dual 2TB Gen5 RAID", priceDelta: 22000 },
    ],
    warrantyOptions: [
      { id: "1yr", label: "1-Year Standard", detail: "48-hr repair SLA + doorstep", priceDelta: 0 },
      { id: "3yr", label: "3-Year India Shield", detail: "Priority parts + accidental surge", priceDelta: 8990 },
    ],
  },
  {
    id: "zorvex",
    cardId: "zorvex17",
    name: "ZORVEX 17",
    tagline: "Beyond Extreme.",
    colorway: "Matte Obsidian",
    tier: "Flagship Apex",
    basePrice: 200000,
    basePriceDisplay: "₹2,00,000+",
    image: zorvexImg,
    heroSpecsSummary: "RTX 5090 · 360Hz Mini-LED",
    specs: [
      { label: "Display", value: '17" Mini-LED 360Hz' },
      { label: "GPU", value: "RTX 5090" },
      { label: "CPU", value: "Core Ultra 9 HX" },
      { label: "RAM", value: "64GB DDR5" },
      { label: "Cooling", value: "Liquid cooling + modular armor" },
    ],
    ramOptions: [
      { id: "64gb", label: "64GB DDR5", detail: "6400MHz Low-Latency (Base)", priceDelta: 0 },
      { id: "96gb", label: "96GB DDR5", detail: "Overclocked XMP Profile", priceDelta: 19000 },
      { id: "128gb", label: "128GB DDR5", detail: "Maximum Apex Memory", priceDelta: 36000 },
    ],
    storageOptions: [
      { id: "2tb", label: "2TB NVMe", detail: "PCIe Gen5 SSD (Base)", priceDelta: 0 },
      { id: "4tb", label: "4TB NVMe", detail: "Dual Gen5 RAID-0", priceDelta: 16000 },
      { id: "8tb", label: "8TB NVMe", detail: "Dual 4TB Enterprise Gen5", priceDelta: 42000 },
    ],
    warrantyOptions: [
      { id: "1yr", label: "1-Year Apex Care", detail: "48-hr priority courier + coolant refill", priceDelta: 0 },
      { id: "3yr", label: "3-Year Apex Shield", detail: "Zero-downtime swap + surge cover", priceDelta: 12990 },
    ],
  },
];

export const MODELS_BY_ID: Record<ModelId, LaptopModel> = {
  kavix: LAPTOP_MODELS[0],
  drakx: LAPTOP_MODELS[1],
  zorvex: LAPTOP_MODELS[2],
};

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}
