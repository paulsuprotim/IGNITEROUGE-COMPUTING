<div align="center">

# ⚡ IGNITEROUGE COMPUTING

### Born in India. Built for the underground.

**A cinematic React experience for India's next-generation gaming laptop brand.**

[![Live Demo](https://img.shields.io/badge/🚀_LIVE_DEMO-EXPLORE_THE_ARsenal-FB541B?style=for-the-badge)](https://paulsuprotim.github.io/IGNITEROUGE-COMPUTING/)
[![License](https://img.shields.io/badge/LICENSE-Apache--2.0-FFF700?style=for-the-badge&logo=opensourceinitiative&logoColor=111111)](LICENSE)
[![TypeScript](https://img.shields.io/badge/TYPESCRIPT-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/REACT_19-61DAFB?style=for-the-badge&logo=react&logoColor=111111)](https://react.dev/)
[![Vite](https://img.shields.io/badge/VITE-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)

</div>

---

## <img src="public/aagat-15.png" width="28" /> Mission Brief

IGNITEROUGE is a high-impact brand showcase and laptop configurator. It blends tactical visual design, animated storytelling, boot audio, and a responsive product experience for a fictional Indian gaming-laptop lineup.

<details open>
<summary><b>🔥 EXPLORE THE EXPERIENCE</b></summary>

| Area | What happens |
|---|---|
| **Boot sequence** | A branded splash screen introduces the arsenal with a cinematic ignition effect. |
| **Scroll experience** | Progress indicators, atmospheric glows, motion effects, and parallax-style sections create depth. |
| **Laptop lineup** | Browse KAVIX 15, DRAKX 16, and ZORVEX 17. |
| **Configurator** | Select RAM, storage, warranty, and RGB presets before calculating a live estimated total. |
| **Brand story** | Discover the product vision and the engineering philosophy behind IGNITEROUGE. |
| **Audio** | Boot sounds and visual feedback enhance the interactive hardware theme. |

</details>

---

## 🖥️ Choose Your Arsenal

<table>
<tr>
<td width="33%" align="center">

<img src="src/assets/images/kavix_15_1796105156885.jpg" width="100%" alt="KAVIX 15" />

### KAVIX 15
**Core Tactical** · **₹74,990**

15.6-inch FHD 144Hz

RTX 4050 · Core i7 H-series

16GB DDR5 · Dual-fan cooling

</td>
<td width="33%" align="center">

<img src="src/assets/images/drakx_16_1796105156514.jpg" width="100%" alt="DRAKX 16" />

### DRAKX 16
**High-Caliber** · **₹1,20,000**

16-inch QHD 240Hz

RTX 5070 · Core i9 HX-series

32GB DDR5 · Vapor chamber

</td>
<td width="33%" align="center">

<img src="src/assets/images/zorvex_17_1796105157461.jpg" width="100%" alt="ZORVEX 17" />

### ZORVEX 17
**Flagship Apex** · **₹2,00,000+**

17-inch Mini-LED 360Hz

RTX 5090 · Core Ultra 9 HX

64GB DDR5 · Liquid cooling

</td>
</tr>
</table>

---

## 🎮 Feature Arsenal

- **Interactive configurator** — RAM, storage, warranty, and visual preset controls
- **Animated React interface** — Powered by `motion/react`
- **Responsive product storytelling** — Desktop-first, mobile-ready layouts
- **Branded splash sequence** — Cinematic opening state
- **Ambient visual system** — Glow fields, grain, and solar-orange accents
- **Audio boot experience** — Generated and packaged boot audio assets
- **Live INR estimates** — Instant configuration totals
- **Back-to-top navigation** — Smooth return to the command view
- **Scroll progress feedback** — Fixed tactical progress bar

---

## 🧰 Tech Stack

| Technology | Purpose |
|---|---|
| **React 19** | Component-based interface |
| **TypeScript** | Typed application logic |
| **Vite** | Development server and production build |
| **Tailwind CSS 4** | Utility-first visual styling |
| **Motion** | Animation and spring transitions |
| **Lucide React** | Interface iconography |
| **Express** | Server-side tooling support |
| **Google Gen AI SDK** | AI capability integration |
| **Web Audio API** | Boot and ignition sound behavior |

---

## 🚀 Quick Start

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

Open `http://localhost:3000`.

### Available scripts

| Command | Action |
|---|---|
| `npm run dev` | Start Vite on port 3000 |
| `npm run build` | Create the production build |
| `npm run preview` | Preview the built app |
| `npm run lint` | Run TypeScript type checking |
| `npm run clean` | Remove the `dist` directory |

### Environment variables

Review `.env.example`, then create a local `.env` file for any API credentials used by your build.

> Do not commit real API keys or private environment values.

---

## 🗂️ Project Map

```text
IGNITEROUGE-COMPUTING/
├── public/
│   ├── *.jpg / *.png       # Laptop and public brand imagery
│   └── *.mp3 / *.wav       # Boot and ignition audio
├── src/
│   ├── assets/images/      # Imported product renders
│   ├── components/         # React UI sections and configurator
│   ├── data/models.ts      # Laptop data, specs, and upgrades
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
<summary><b>🛠️ Customization Guide</b></summary>

### Change laptop specifications

Edit `src/data/models.ts`. The `LAPTOP_MODELS` array contains names, base prices, specs, images, RAM upgrades, storage upgrades, and warranty options.

### Change the brand palette

Update the theme variables and utility classes in `src/index.css`, `tailwind` configuration, or component classes.

### Replace product imagery

Add an image to `src/assets/images/`, then update the model's `image` import in `src/data/models.ts`.

### Update audio

Replace assets in `public/` and adjust initialization behavior in `src/utils/audio.ts` or `generate-audio.js`.

</details>

---

## 🔒 AI Configuration

The project includes Google Gen AI dependencies and server-side Gemini capability metadata. Keep any API credentials on the server side and never expose private keys in browser code.

---

## 🤝 Contributing

Contributions are welcome.

1. Fork the repository
2. Create a branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m "Add your feature"`
4. Push the branch: `git push origin feature/your-feature`
5. Open a Pull Request

Please keep UI changes responsive and avoid committing local environment files.

---

## 📄 License

This project is licensed under the **Apache-2.0 License**. See the source license headers and repository settings for details.

---

<div align="center">

**IGNITEROUGE COMPUTING**

<sub>IGNITE · ROGUE · CONQUER</sub>

<a href="https://github.com/paulsuprotim/IGNITEROUGE-COMPUTING">View Repository</a>
·
<a href="https://github.com/paulsuprotim/IGNITEROUGE-COMPUTING/issues">Report an Issue</a>

</div>
