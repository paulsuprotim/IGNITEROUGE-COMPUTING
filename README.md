<div align="center">

<!-- Animated typing banner -->
<img src="https://readme-typing-svg.demolab.com?font=Orbitron&weight=900&size=38&duration=2600&pause=900&color=FFF700&center=true&vCenter=true&width=900&height=70&lines=IGNITEROUGE+COMPUTING;IGNITE.+ROGUE.+CONQUER.;ENGINEERED+FOR+INDIA" alt="IGNITEROUGE Computing animated title" />

### Born in India. Built for the underground.

**A cinematic React experience for India's next-generation gaming laptop brand.**

[![Live Demo](https://img.shields.io/badge/⚡_LIVE_DEMO-ENTER_THE_ARSENAL-FF4500?style=for-the-badge&logo=github&logoColor=white)](https://paulsuprotim.github.io/IGNITEROUGE-COMPUTING/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=111111)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)

<img src="https://capsule-render.vercel.app/api?type=waving&height=95&section=header&color=0:18181B,100:FFF700&fontAlignY=60&animation=twinkling" width="100%" alt="Animated header divider" />

</div>

## ⚡ Mission Brief

**IGNITEROUGE Computing** is a high-impact laptop showcase and configurator built around a cinematic, tactical visual identity. Explore the lineup, compare hardware, customize upgrades, and calculate live pricing in INR.

> `13 components` · `Motion-driven interface` · `Boot audio` · `Live configurator`

<div align="center">

| 🎮 Boot Sequence | 🖥️ Product Showcase | 🔧 Live Configurator | 🌡️ India-ready Thinking |
|:---:|:---:|:---:|:---:|
| Cinematic splash screen | Animated laptop lineup | RAM, storage & warranty | Design inspired by local conditions |

</div>

---

## 🖥️ Choose Your Arsenal

<table>
<tr>
<td width="33%" align="center">

<img src="src/assets/images/kavix_15_1796105156885.jpg" width="100%" alt="KAVIX 15" />

### ⚡ KAVIX 15
**Core Tactical** · **₹74,990**

`15.6&quot; FHD 144Hz`  
`RTX 4050` · `Core i7 H-series`  
`16GB DDR5` · `Dual-fan cooling`

</td>
<td width="33%" align="center">

<img src="src/assets/images/drakx_16_1796105156514.jpg" width="100%" alt="DRAKX 16" />

### 🔥 DRAKX 16
**High-Caliber** · **₹1,20,000**

`16&quot; QHD 240Hz`  
`RTX 5070` · `Core i9 HX-series`  
`32GB DDR5` · `Vapor chamber`

</td>
<td width="33%" align="center">

<img src="src/assets/images/zorvex_17_1796105157461.jpg" width="100%" alt="ZORVEX 17" />

### 🌀 ZORVEX 17
**Flagship Apex** · **₹2,00,000+**

`17&quot; Mini-LED 360Hz`  
`RTX 5090` · `Core Ultra 9 HX`  
`64GB DDR5` · `Liquid cooling`

</td>
</tr>
</table>

---

## 🧬 Feature Matrix

| Feature | Details |
|---|---|
| 🎬 **Boot experience** | Branded splash sequence with ignition audio |
| 🧲 **Smooth motion** | Spring transitions and scroll-driven effects with Motion |
| ⚙️ **Configurator** | RAM, storage, warranty and RGB preset selection |
| 💰 **Live estimates** | Instant INR total calculation for every configuration |
| 📊 **Scroll telemetry** | Fixed progress indicator tracks page position |
| 🌌 **Atmospheric UI** | Solar glows, grain, watermarks and amber highlights |
| 🎨 **Four RGB moods** | Solar Flame, Cyber Cyan, Crimson Dawn and Stealth Obsidian |
| 📱 **Responsive layout** | Desktop-first presentation with mobile support |
| ⬆️ **Back-to-top** | Quick return navigation for long-form browsing |

---

## 🧰 Technology Stack

<div align="center">

<img src="https://skillicons.dev/icons?i=react,ts,vite,tailwind,nodejs,express&theme=dark" alt="Technology icons" />

</div>

| Technology | Role |
|---|---|
| **React 19** | Component-based interface |
| **TypeScript** | Typed application logic |
| **Vite** | Fast development and production builds |
| **Tailwind CSS 4** | Utility-first styling system |
| **Motion** | Animations and spring transitions |
| **Lucide React** | Interface iconography |
| **Express** | Server-side tooling support |
| **Google Gen AI SDK** | Optional AI integration |
| **Web Audio API** | Boot and ignition sound behavior |

---

## 🚀 Launch Sequence

### Prerequisites

- Node.js 18+
- npm, pnpm, or yarn

### Run locally

```bash
git clone https://github.com/paulsuprotim/IGNITEROUGE-COMPUTING.git
cd IGNITEROUGE-COMPUTING
npm install
npm run dev
```

Open **http://localhost:3000**.

### Command Deck

| Command | Action |
|---|---|
| `npm run dev` | Start Vite on port 3000 |
| `npm run build` | Create the production build |
| `npm run preview` | Preview the built app |
| `npm run lint` | Run TypeScript type checking |
| `npm run clean` | Remove the `dist` directory |

### Environment Setup

Review `.env.example`, then create a local `.env` if the application uses API credentials.

> **Security first:** never commit real API keys or private environment values.

---

## 🗺️ Project Map

```text
IGNITEROUGE-COMPUTING/
├── public/                 # Brand imagery and audio assets
├── src/
│   ├── assets/images/      # Laptop renders
│   ├── components/         # UI, configurator and sections
│   ├── data/models.ts      # Products, specs and upgrades
│   ├── utils/audio.ts      # Audio initialization
│   ├── App.tsx             # Application composition
│   ├── main.tsx            # React entry point
│   └── index.css           # Global visual system
├── .env.example
├── generate-audio.js
├── package.json
└── vite.config.ts
```

---

<details>
<summary><b>🔧 Customize the Arsenal</b></summary>

### Change laptop specifications

Edit `src/data/models.ts`. The `LAPTOP_MODELS` array contains names, prices, displays, processors, GPUs, cooling systems and upgrade options.

### Change the brand palette

Update `src/index.css` and the Tailwind utility classes used by components.

### Replace product imagery

Add a new image to `src/assets/images/`, then update the matching model import in `src/data/models.ts`.

### Update boot audio

Replace assets in `public/` and adjust `src/utils/audio.ts` or `generate-audio.js`.

</details>

---

## 🤝 Contribute

1. Fork the repository.
2. Create a feature branch:
   ```bash
   git checkout -b feature/your-feature
   ```
3. Commit the change:
   ```bash
   git commit -m "Add your feature"
   ```
4. Push the branch and open a Pull Request.

Keep interface changes responsive, accessible and consistent with the existing solar-red visual identity.

---

## 📊 Repository Pulse

<div align="center">

<img src="https://github-readme-stats.vercel.app/api/top-langs/?username=paulsuprotim&layout=compact&theme=vision-friendly-dark&hide_border=true&langs_count=4" alt="Most used languages" />

</div>

| Language | Share |
|---|---:|
| TypeScript | 96.1% |
| JavaScript | 2.2% |
| CSS | 1.1% |
| HTML | 0.6% |

---

## 📄 License

This project is released under the **Apache-2.0 License**. See the repository's license information before redistribution or commercial use.

<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Orbitron&weight=700&size=20&duration=2200&pause=1000&color=FFF700&center=true&vCenter=true&width=700&height=45&lines=IGNITEROUGE+COMPUTING;IGNITE.+ROGUE.+CONQUER." alt="Animated footer signature" />

<a href="https://github.com/paulsuprotim/IGNITEROUGE-COMPUTING">View Repository</a> ·
<a href="https://github.com/paulsuprotim/IGNITEROUGE-COMPUTING/issues">Report an Issue</a>

<img src="https://capsule-render.vercel.app/api?type=waving&height=100&section=footer&color=0:FFF700,100:18181B" width="100%" alt="Animated footer divider" />

</div>
