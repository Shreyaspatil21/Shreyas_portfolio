
import { useEffect, useState } from "react";

export const CustomCursor = () => {
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [trailingPosition, setTrailingPosition] = useState({ x: 0, y: 0 });
    const [isHovering, setIsHovering] = useState(false);

    useEffect(() => {
        const updateMousePosition = (e: MouseEvent) => {
            setPosition({ x: e.clientX, y: e.clientY });
        };

        const handleMouseOver = (e: MouseEvent) => {
            if ((e.target as HTMLElement).tagName === 'BUTTON' || (e.target as HTMLElement).tagName === 'A' || (e.target as HTMLElement).closest('button') || (e.target as HTMLElement).closest('a')) {
                setIsHovering(true);
            } else {
                setIsHovering(false);
            }
        };

        window.addEventListener("mousemove", updateMousePosition);
        window.addEventListener("mouseover", handleMouseOver);

        return () => {
            window.removeEventListener("mousemove", updateMousePosition);
            window.removeEventListener("mouseover", handleMouseOver);
        };
    }, []);

    useEffect(() => {
        const moveTrailingCursor = () => {
            setTrailingPosition((prev) => ({
                x: prev.x + (position.x - prev.x) * 0.1,
                y: prev.y + (position.y - prev.y) * 0.1,
            }));
            requestAnimationFrame(moveTrailingCursor);
        };
        const animationId = requestAnimationFrame(moveTrailingCursor);
        return () => cancelAnimationFrame(animationId);
    }, [position]);

    return (
        <>
            <div
                className="fixed top-0 left-0 w-4 h-4 rounded-full bg-primary pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 mix-blend-difference hidden md:block"
                style={{
                    transform: `translate(${position.x}px, ${position.y}px) scale(${isHovering ? 1.5 : 1})`,
                    transition: 'transform 0.1s ease',
                }}
            />
            <div
                className="fixed top-0 left-0 w-8 h-8 rounded-full border border-primary pointer-events-none z-[9998] -translate-x-1/2 -translate-y-1/2 hidden md:block transition-all duration-300 ease-out"
                style={{
                    transform: `translate(${trailingPosition.x}px, ${trailingPosition.y}px) scale(${isHovering ? 2 : 1})`,
                    opacity: isHovering ? 0.5 : 0.8,
                }}
            />
        </>
    );
};
