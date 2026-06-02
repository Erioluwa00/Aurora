import React, { useEffect, useState } from "react";
import styles from "./Preloader.module.css";
import gsap from "gsap";

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [sparkles, setSparkles] = useState<{ id: number; top: number; left: number; delay: number }[]>([]);

  useEffect(() => {
    // Generate random sparkle offsets
    const newSparkles = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      top: Math.random() * 80 + 10,
      left: Math.random() * 80 + 10,
      delay: Math.random() * 2,
    }));
    setSparkles(newSparkles);

    const tl = gsap.timeline({
      onComplete: () => {
        // Drop preloader
        gsap.to(`.${styles.preloaderContainer}`, {
          opacity: 0,
          duration: 1.2,
          ease: "power4.inOut",
          onComplete: onComplete,
        });
      },
    });

    // Animate logo letters revealing
    tl.fromTo(
      `.${styles.letter}`,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, stagger: 0.15, ease: "power3.out" }
    );

    // Animate brand line drawing out
    tl.fromTo(
      `.${styles.line}`,
      { width: "0%" },
      { width: "100%", duration: 1.2, ease: "power2.inOut" },
      "-=0.5"
    );

    // Slogan reveal
    tl.fromTo(
      `.${styles.slogan}`,
      { y: 15, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power2.out" },
      "-=0.4"
    );

    // Slogan items reveal
    tl.fromTo(
      `.${styles.item}`,
      { opacity: 0, scale: 0.8 },
      { opacity: 0.6, scale: 1, duration: 0.8, stagger: 0.1, ease: "power2.out" },
      "-=0.2"
    );

    // Hold visual for a bit
    tl.to({}, { duration: 1 });
  }, [onComplete]);

  return (
    <div className={styles.preloaderContainer}>
      <div className={styles.sparkleContainer}>
        {sparkles.map((sp) => (
          <div
            key={sp.id}
            className={styles.sparkle}
            style={{
              top: `${sp.top}%`,
              left: `${sp.left}%`,
              animationDelay: `${sp.delay}s`,
            }}
          >
            <svg viewBox="0 0 24 24" className={styles.sparkleSvg}>
              <path d="M12 0Q12 12 24 12Q12 12 12 24Q12 12 0 12Q12 12 12 0Z" />
            </svg>
          </div>
        ))}
      </div>

      <div className={styles.content}>
        <div className={styles.logoWrapper}>
          <h1 className={styles.logo}>
            <span className={styles.letter}>A</span>
            <span className={styles.letter}>U</span>
            <span className={styles.letter}>R</span>
            <span className={styles.letter}>O</span>
            <span className={styles.letter}>R</span>
            <span className={styles.letter}>A</span>
          </h1>
        </div>
        
        <div className={styles.line} />
        
        <p className={styles.slogan}>MAISON DE HAUTE JOAILLERIE</p>

        <div className={styles.itemsList}>
          <span className={styles.item}>FINEST GOLD</span>
          <span className={styles.dot}>✦</span>
          <span className={styles.item}>FLAWLESS DIAMONDS</span>
          <span className={styles.dot}>✦</span>
          <span className={styles.item}>EXQUISITE CRAFTSMANSHIP</span>
        </div>
      </div>
    </div>
  );
};
