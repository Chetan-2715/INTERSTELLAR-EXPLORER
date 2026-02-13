# 🌌 AI For Space Things (Interstellar Explorer)

**AI For Space Things** is a cutting-edge web application designed to bring the cosmos to your fingertips. Combining the power of **Google Gemini AI** with immersive **3D visualizations**, this platform offers real-time space weather data, satellite tracking, and an interactive AI assistant for all your astronomical queries.

![Project Banner](public/banner.png) *(Note: Add a banner image to public/ folder if available)*

## 🚀 Features

### 🌟 Core Experience
- **Immersive 3D Landing Page**: A visually stunning introduction featuring a 3D Spline scene, starfields, and parallax effects.
- **AI-Powered Assistant**: Interact with a holographic AI astronaut powered by **Google Gemini 1.5 Flash**, capable of answering complex astronomical questions and analyzing space mission data.
- **Hyperspeed Navigation**: Seamless transitions between pages with a custom hyperspeed warp effect.

### 🛰️ Interactive Modules
1. **Satellite Tracker**:
   - Real-time visualization of satellite positions using `satellite.js`.
   - 3D globe integration with orbit paths.
   - Live telemetry data for major satellites (ISS, Hubble, etc.).

2. **Black Hole Simulation**:
   - A scientifically-inspired visual simulation of a black hole's event horizon and accretion disk.
   - Interactive controls to explore gravitational lensing effects.

3. **Space Weather Station**:
   - Live data feed from NOAA/NASA APIs monitoring solar flares, geomagnetic storms, and solar wind conditions.
   - Critical alerts for space weather events affecting Earth.

4. **Vision Analysis**:
   - Upload images of celestial bodies or spacecraft components.
   - The AI identifies objects, detects anomalies, and provides detailed scientific breakdowns.

## 🛠️ Technology Stack

This project is built with a modern, high-performance stack focusing on 3D graphics and AI integration.

- **Frontend Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **UI Library**: [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) with custom animations and glassmorphism effects.
- **3D Graphics**: 
  - [Three.js](https://threejs.org/) & [React Three Fiber](https://docs.pmnd.rs/react-three-fiber)
  - [Drei](https://github.com/pmndrs/drei) for utility components.
  - [Spline](https://spline.design/) for high-fidelity 3D assets.
- **AI Integration**: [Google Generative AI SDK](https://ai.google.dev/) (Gemini 1.5 Flash).
- **State Management**: [Zustand](https://github.com/pmndrs/zustand).
- **Motion**: [Framer Motion](https://www.framer.com/motion/) for complex UI transitions.
- **Icons**: [Lucide React](https://lucide.dev/).

## 🔧 Installation & Setup

Follow these steps to get the mission control running on your local machine.

### Prerequisites
- Node.js 18+ installed.
- A Google Cloud Project with the **Gemini API** enabled.

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/ai-space-things.git
cd ai-space-things
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Create a `.env` file in the root directory by copying the example:

```bash
cp env.example .env
```

Open the `.env` file and add your Google Gemini API key:

```env
GEMINI_API_KEY=your_actual_api_key_here
```
> **Note**: Never commit your `.env` file to version control. It is already included in `.gitignore`.

### 4. Start the Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to begin the exploration.

## 📂 Project Structure

```
├── app/                  # Next.js App Router pages and layouts
│   ├── dashboard/        # Protected mission control routes
│   │   ├── astronaut/    # AI Chat interface
│   │   ├── blackhole-effect/ # Simulation component
│   │   └── ...
│   ├── api/              # Server-side API routes (safe key usage)
│   └── page.tsx          # Landing page with 3D intro
├── components/           # Reusable UI and 3D components
│   ├── ui/               # Buttons, Cards, Inputs (Shadcn/Custom)
│   ├── canvas/           # Three.js canvas setups
│   └── satellite/        # Satellite tracking logic
├── lib/                  # Utilities, hooks, and AI service configurations
├── public/               # Static assets (images, models)
└── styles/               # Global styles and Tailwind configurations
```

## 🤝 Contributing

We welcome contributions from fellow space explorers! If you'd like to improve the simulations, add new data sources, or optimize the AI interaction:

1. Fork the repository.
2. Create a feature branch (`git checkout -b feature/AmazingFeature`).
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4. Push to the branch (`git push origin feature/AmazingFeature`).
5. Open a Pull Request.

## 📜 License

Distributed under the MIT License. See `LICENSE` for more information.

---

*“The cosmos is within us. We are made of star-stuff. We are a way for the universe to know itself.”* – Carl Sagan
