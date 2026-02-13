"use client";

import React, { MouseEvent, useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface RippleButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    rippleColor?: string;
    duration?: string;
    onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
}

export const RippleButton = React.forwardRef<
    HTMLButtonElement,
    RippleButtonProps
>(
    (
        { className, children, onClick, rippleColor = "rgba(255, 255, 255, 0.5)", duration = "600ms", ...props },
        ref,
    ) => {
        const [buttonRipples, setButtonRipples] = useState<
            Array<{ x: number; y: number; size: number; key: number }>
        >([]);

        const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
            createRipple(e);
            onClick?.(e);
        };

        const createRipple = (e: MouseEvent<HTMLButtonElement>) => {
            const button = e.currentTarget;
            const rect = button.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;

            const newRipple = { x, y, size, key: Date.now() };
            setButtonRipples((prev) => [...prev, newRipple]);
        };

        useEffect(() => {
            if (buttonRipples.length > 0) {
                const lastRipple = buttonRipples[buttonRipples.length - 1];
                const timeout = setTimeout(() => {
                    setButtonRipples((prev) =>
                        prev.filter((ripple) => ripple.key !== lastRipple.key),
                    );
                }, parseInt(duration));
                return () => clearTimeout(timeout);
            }
        }, [buttonRipples, duration]);

        return (
            <button
                className={cn(
                    "relative flex cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-background px-4 py-2 text-primary shadow-sm border transition-colors hover:bg-muted/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
                    className,
                )}
                onClick={handleClick}
                ref={ref}
                {...props}
            >
                <span className="relative z-10">{children}</span>
                <span className="pointer-events-none absolute inset-0">
                    {buttonRipples.map((ripple) => (
                        <span
                            key={ripple.key}
                            className="absolute animate-ripple rounded-full opacity-30"
                            style={{
                                width: ripple.size,
                                height: ripple.size,
                                top: ripple.y,
                                left: ripple.x,
                                backgroundColor: rippleColor,
                                transform: "scale(0)",
                                // @ts-ignore
                                "--duration": duration,
                            }}
                        />
                    ))}
                </span>
            </button>
        );
    },
);

RippleButton.displayName = "RippleButton";
