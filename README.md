# Hawa Sathi (हवा साथी) — AI Smog & Clean-Air Community Companion

> **A GenAI-powered assistant helping families and urban communities navigate severe winter smog and urban air pollution with hyper-local intelligence, DIY indoor air hacks, low-emission daily routines, and quantified personal & climate impact.**

---

## 🌟 Key Features

### 1. 📡 Hyper-Local Smog & Inversion Telemetry
- **Live Air Data**: Direct integration with the **Open-Meteo Air Quality API** (hourly PM2.5, PM10, NO₂, CO, SO₂, Ozone, Dust).
- **Atmospheric Thermal Inversion Alert**: Automatically calculates surface thermal inversion traps during cold mornings/nights when vehicular soot and biomass smoke cannot escape.
- **Golden Ventilation Window**: Pinpoints the 2-hour midday solar convection window when ground smog dips to its lowest level, allowing controlled indoor fresh-air flush without trapping toxic particulates.
- **Berkeley Earth Cigarette Equivalence**: Viscerally conveys ambient lung toxicity by converting inhaled PM2.5 into equivalent passively smoked cigarettes per day.

### 2. 🤖 GenAI Family Routine Optimizer
- **Vulnerability-Aware Customization**: Adjusts exposure thresholds based on household composition:
  - Infants and children (elevated respiratory rate)
  - Elderly grandparents (cardiovascular sensitivity)
  - Asthmatic / COPD family members (bronchospasm defense)
  - Housing structure and commute method (two-wheeler vs metro vs car)
- **24-Hour Adaptive Schedule**: Step-by-step guidance covering morning commutes, covered cooking techniques, safe exercise times, and nocturnal clean-room sanctuaries.
- **Sustainable Alternatives & Indoor Hacks**: Recommends electric public transit, induction cooking, and natural room sealing with immediate quantification of avoided soot and saved CO₂.

### 3. 🛠️ DIY Indoor Air Quality (IAQ) Hacks Wizard
- **Interactive Corsi-Rosenthal Box Designer**:
  - Live calculations for CADR (CFM), Air Changes Per Hour (ACH), and material cost in ₹ INR vs ₹20,000+ commercial HEPA purifiers (up to 90% savings).
  - Step-by-step assembly blueprints (12", 16", 20" box fans with MERV 13 / HEPA H11 filters).
- **Draft & Wet Curtain Air Scrubber**: Zero-cost ambient particulate absorption using damp coarse cotton fabrics and DIY door sweep draft stoppers.
- **Scientific Plant Bio-Filtration**: Demystifies botanical capabilities (Snake plant for nocturnal CAM oxygen, Areca palm for airway humidification, Spider plant for VOC uptake).

### 4. 👁️ Gemini Multimodal Vision Diagnostics
- **Room & Window Draft Scan**: Uploads photos of door sweeps and window tracks to identify air leakage gaps and recommend specific silicone seals.
- **Filter Health Inspector**: Evaluates filter discoloration and fiber saturation to predict remaining useful days before replacement.
- **Community Smoke & Illegal Burning Watchdog**: Analyzes photos of open garbage or biomass burning, validates environmental violations under CPCB GRAP guidelines, and auto-drafts a formal municipal complaint letter.

### 5. 📊 Direct Impact & Health Exposure Calculator
- **Physical Exposure Metrics**: Tracks cumulative micrograms (µg) of PM2.5 kept out of the alveolar bloodstream and equivalent cigarettes avoided.
- **Climate Impact Ledger**: Measures kilograms of CO₂e emissions reduced by green transit and zero-combustion heating.
- **Interactive "What-If" Simulator**: Toggle daily habits in real time to witness the dramatic compounding impact of micro-decisions.

### 6. 🎙️ Bilingual Conversational Assistant (English & Hindi)
- Ask complex questions in natural language or voice.
- Integrated Web Speech API for voice queries and audio guidance.
- Employs Google Gemini 1.5 Flash with fallback to an offline intelligent rules engine.

---

## 🚀 Getting Started

**Live App:** https://hawa-sathi-k-adx4.vercel.app/

### Prerequisites
- Node.js (v18+) & npm

### Installation
```bash
# Clone or navigate to the directory
cd c6

# Install dependencies
npm install

# Run the development server
npm run dev

# Or build for production
npm run build
npm run preview
```

### Configuring Google Gemini AI (Optional)
The application works right out of the box with an intelligent built-in expert engine. To activate live Gemini 1.5 Flash and Gemini Vision:
1. Click the **"Gemini Key"** button in the top navigation bar.
2. Enter your API key from [Google AI Studio](https://aistudio.google.com/app/apikey).
3. The key is securely saved in your browser's private local storage.

---

## 🛡️ Scientific & Environmental Grounding
- **Particulate Standards**: World Health Organization (WHO) Global Air Quality Guidelines 2021 & Central Pollution Control Board (CPCB) India.
- **Cigarette Equivalence Model**: Berkeley Earth dosimetric formula (~22 µg/m³ PM2.5 for 24h ≈ 1 cigarette).
- **Thermal Inversion Physics**: Planetary boundary layer nocturnal cooling and afternoon solar radiation convection.
- **Aerosol Filtration**: Clean Air Delivery Rate (CADR) and Air Changes per Hour (ACH) formulas for Corsi-Rosenthal boxes.
