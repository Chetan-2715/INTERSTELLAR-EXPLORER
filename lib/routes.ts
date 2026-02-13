import { Scan, Activity, Bot, BrainCircuit } from "lucide-react";

export const APP_ROUTES = [
    {
        title: "Vision Control",
        path: "/dashboard/vision",
        icon: Scan,
        description: "Analyze celestial images for constellation detection, exoplanet signatures, debris identification, and more using AI vision models."
    },
    {
        title: "Space Weather",
        path: "/dashboard/weather",
        icon: Activity,
        description: "Monitor real-time geomagnetic storms, solar wind data, solar flares using NASA/NOAA telemetry."
    },
    {
        title: "AI Assistant",
        path: "/dashboard/astronaut",
        icon: Bot,
        description: "Ask space-related questions, get explanations, and consult the AI astronaut assistant."
    },
    {
        title: "Cosmic Quiz",
        path: "/dashboard/quiz",
        icon: BrainCircuit,
        description: "Test your cosmic knowledge with dynamic AI-generated quizzes from easy level to real astronaut mode."
    },

];
