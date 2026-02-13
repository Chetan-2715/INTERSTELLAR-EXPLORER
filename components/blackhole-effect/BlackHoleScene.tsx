"use client";

import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Stars, Float } from "@react-three/drei";
import * as THREE from "three";
import { Card } from "@/components/ui/Card";
import { Info } from "lucide-react";

// -----------------------------------------------------------------------------
// 1. THE EVENT HORIZON (The Black Sphere)
// -----------------------------------------------------------------------------
function EventHorizon() {
    return (
        <mesh>
            <sphereGeometry args={[1.5, 64, 64]} />
            <meshBasicMaterial color="#000000" />

            {/* The Photon Ring (Glowing Rim) */}
            <mesh scale={[1.02, 1.02, 1.02]}>
                <sphereGeometry args={[1.5, 64, 64]} />
                <meshBasicMaterial
                    color="#ff6600"
                    transparent
                    opacity={0.3}
                    side={THREE.BackSide}
                    blending={THREE.AdditiveBlending}
                />
            </mesh>
        </mesh>
    );
}

// -----------------------------------------------------------------------------
// 2. THE ACCRETION DISK (Particle Vortex)
// -----------------------------------------------------------------------------
function AccretionDisk() {
    const count = 4000; // Number of particles

    // Generate random positions in a flat ring shape
    const particles = useMemo(() => {
        const temp = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            // Distance from center (Inner Edge 2.0, Outer Edge 8.0)
            const r = 2 + Math.random() * 6;
            // Angle (0 to 360 degrees)
            const theta = Math.random() * Math.PI * 2;

            // Convert Polar to Cartesian (Flat on X-Z plane)
            // Add slight Y variation for volume
            temp[i * 3] = r * Math.cos(theta);     // X
            temp[i * 3 + 1] = (Math.random() - 0.5) * 0.2; // Y (Thickness)
            temp[i * 3 + 2] = r * Math.sin(theta); // Z
        }
        return temp;
    }, []);

    const pointsRef = useRef<THREE.Points>(null);

    // Animate the rotation
    useFrame((state, delta) => {
        if (pointsRef.current) {
            // Inner parts should theoretically move faster, but uniform rotation looks cleaner for this low-poly version
            pointsRef.current.rotation.y += delta * 0.2;
        }
    });

    return (
        <points ref={pointsRef}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    args={[particles, 3]}
                />
            </bufferGeometry>
            {/* Glowing Orange Particles */}
            <pointsMaterial
                size={0.08}
                color="#ffaa44"
                transparent
                opacity={0.8}
                blending={THREE.AdditiveBlending}
                sizeAttenuation={true}
                depthWrite={false}
            />
        </points>
    );
}

// -----------------------------------------------------------------------------
// 3. MAIN SCENE
// -----------------------------------------------------------------------------
export default function BlackHoleScene() {
    return (
        <div className="relative w-full h-full">
            <Canvas camera={{ position: [0, 3, 12], fov: 45 }}>
                {/* Visual Effects */}
                <color attach="background" args={['#000000']} />
                <Stars radius={300} depth={50} count={7000} factor={4} saturation={0} fade speed={1} />
                <ambientLight intensity={0.2} />

                {/* The Black Hole Group */}
                <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
                    <group rotation={[0.2, 0, 0.1]}> {/* Tilted View */}
                        <EventHorizon />
                        <AccretionDisk />
                    </group>
                </Float>

                {/* Controls */}
                <OrbitControls
                    enablePan={false}
                    minDistance={3}
                    maxDistance={20}
                    autoRotate
                    autoRotateSpeed={0.5}
                />
            </Canvas>

            {/* Overlay Info Card */}
            <div className="absolute bottom-8 left-8 max-w-sm pointer-events-auto">
                <Card glow className="bg-black/60 backdrop-blur-md border-orange-500/30 p-6">
                    <div className="flex items-center gap-3 mb-3">
                        <Info className="w-6 h-6 text-orange-400" />
                        <h2 className="font-orbitron font-bold text-xl text-orange-100">SINGULARITY</h2>
                    </div>
                    <p className="text-sm text-orange-200/80 leading-relaxed font-mono">
                        Simulated accretion disk of superheated matter orbiting an event horizon.
                        Light cannot escape the center.
                        <br /><br />
                        <span className="text-orange-500 font-bold">WARNING:</span> Gravitational time dilation active.
                    </p>
                </Card>
            </div>
        </div>
    );
}
