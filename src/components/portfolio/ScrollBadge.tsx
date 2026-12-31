import { ArrowDown } from "lucide-react";
import { useEffect, useState } from "react";

export const ScrollBadge = () => {
    const [rotation, setRotation] = useState(0);
    const [opacity, setOpacity] = useState(1);

    useEffect(() => {
        const handleScroll = () => {
            // Rotate based on scroll position
            setRotation(window.scrollY / 5);

            // Fade out the badge as we scroll down
            // Starts fading immediately, completely gone by 400px
            const fadeStart = 0;
            const fadeEnd = 400;
            const currentScroll = window.scrollY;

            let newOpacity = 1;
            if (currentScroll > fadeStart) {
                newOpacity = 1 - (currentScroll - fadeStart) / (fadeEnd - fadeStart);
            }
            setOpacity(Math.max(0, newOpacity));
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    if (opacity <= 0) return null;

    return (
        <div
            className="fixed bottom-8 right-8 z-40 hidden md:flex items-center justify-center mix-blend-difference transition-opacity duration-300 ease-out"
            style={{ opacity }}
        >
            {/* Rotating Text Container */}
            <div
                className="relative w-32 h-32 flex items-center justify-center"
                style={{ transform: `rotate(${rotation}deg)` }}
            >
                <svg viewBox="0 0 100 100" className="w-full h-full animate-[spin_10s_linear_infinite]">
                    <path
                        id="curve"
                        d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                        fill="transparent"
                    />
                    <text className="text-[11px] font-bold uppercase tracking-[0.2em] fill-white font-['Space_Grotesk']">
                        <textPath href="#curve">
                            Scroll for more * Scroll for more *
                        </textPath>
                    </text>
                </svg>
            </div>

            {/* Static Center Arrow */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <ArrowDown className="text-white w-6 h-6 animate-bounce" />
            </div>
        </div>
    );
};
