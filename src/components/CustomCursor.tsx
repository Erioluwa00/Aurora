import React, { useEffect, useState, useRef } from "react";

export const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [ringPosition, setRingPosition] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);
  const [hidden, setHidden] = useState(true);
  
  const ringRef = useRef<HTMLDivElement>(null);
  const delay = 0.15; // trailing delay factor
  const ringPosRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setHidden(false);
    };

    const handleMouseLeave = () => {
      setHidden(true);
    };

    const addHoverEvents = () => {
      const hoverables = document.querySelectorAll(
        "a, button, select, input, textarea, [role='button'], .hover-luxury"
      );
      
      hoverables.forEach((el) => {
        el.addEventListener("mouseenter", () => setHovered(true));
        el.addEventListener("mouseleave", () => setHovered(false));
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    
    // Add hover listeners. Set a small timeout to let the DOM fully mount
    const timeoutId = setTimeout(addHoverEvents, 500);

    // Set up an animation loop for the outer trailing ring
    let animationFrameId: number;
    
    const animateRing = () => {
      // Linear interpolation (lerp) towards current cursor position
      const targetX = position.x;
      const targetY = position.y;
      
      ringPosRef.current.x += (targetX - ringPosRef.current.x) * delay;
      ringPosRef.current.y += (targetY - ringPosRef.current.y) * delay;
      
      setRingPosition({ x: ringPosRef.current.x, y: ringPosRef.current.y });
      
      animationFrameId = requestAnimationFrame(animateRing);
    };

    animateRing();

    // Re-bind hover events on page navigations or mutations
    const observer = new MutationObserver(addHoverEvents);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
      clearTimeout(timeoutId);
      observer.disconnect();
    };
  }, [position.x, position.y]);

  if (hidden) return null;

  return (
    <>
      <div
        className={`custom-cursor ${hovered ? "hovered" : ""}`}
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
        }}
      />
      <div
        ref={ringRef}
        className={`custom-cursor-ring ${hovered ? "hovered" : ""}`}
        style={{
          left: `${ringPosition.x}px`,
          top: `${ringPosition.y}px`,
        }}
      />
    </>
  );
};
