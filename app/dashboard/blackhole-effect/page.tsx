"use client";

import React from "react";
import BlackHoleScene from "@/components/blackhole-effect/BlackHoleScene";

export default function BlackHoleEffectPage() {
    return (
        <div className="h-[calc(100vh-80px)] w-full relative overflow-hidden bg-black flex flex-col">
            <header className="absolute top-0 left-0 right-0 z-10 p-8 pointer-events-none">
                <h1 className="text-4xl font-orbitron font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-purple-400 mb-2 drop-shadow-[0_0_10px_rgba(251,146,60,0.5)]">
                    GARGANTUA SIMULATION
                </h1>
                <p className="text-orange-200/60 font-mono text-sm tracking-widest">
                    GENERAL RELATIVITY // VISUALIZATION
                </p>
            </header>

            <main className="flex-1 w-full h-full">
                <BlackHoleScene />
            </main>
        </div>
    );
}
