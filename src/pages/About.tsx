import React from "react";
import styles from "./About.module.css";

export const About: React.FC = () => {
  return (
    <div className={styles.aboutPage}>
      <div className="container">
        {/* Editorial Header */}
        <div className={styles.headerSection}>
          <p className={styles.subtitle}>THE MAISON HERITAGE</p>
          <h1 className={styles.title}>Our Story</h1>
          <p className={styles.desc}>
            Established on the foundations of architectural geometry and eternal luxury, Aurora crafts fine jewelry that honors raw metals and flawless diamonds.
          </p>
        </div>

        {/* Chapters Section */}
        <div className={styles.chaptersSection}>
          {/* Chapter I */}
          <div className={styles.chapterRow}>
            <div className={styles.chapterTextCol}>
              <p className={styles.chapterNumber}>CHAPTER I</p>
              <h2 className={styles.chapterTitle}>The Genesis of Geometry</h2>
              <p className={styles.chapterParagraph}>
                Aurora was born out of a desire to create jewelry that speaks a modern dialect of design. We rejected the over-decorated legacy layouts of traditional jewelry, choosing instead to focus on the interplay of clean geometric lines and premium structural integrity.
              </p>
              <p className={styles.chapterParagraph}>
                Based in Nigeria and serving clients worldwide, our workshop blends local artisanal filigree methods with state-of-the-art metal forging technology to create pieces that feel completely solid, balanced, and exclusive.
              </p>
            </div>
            <div className={styles.chapterImgCol}>
              <div className={styles.chapterImgWrapper}>
                <img
                  src="https://images.unsplash.com/photo-1573408301185-9146fe634ad0?q=80&w=600"
                  alt="Maison workroom and goldsmith bench"
                  className={styles.chapterImg}
                />
              </div>
            </div>
          </div>

          {/* Chapter II */}
          <div className={styles.chapterRowReverse}>
            <div className={styles.chapterImgCol}>
              <div className={styles.chapterImgWrapper}>
                <img
                  src="https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?q=80&w=600"
                  alt="Raw metals and crystalline reflections"
                  className={styles.chapterImg}
                />
              </div>
            </div>
            <div className={styles.chapterTextCol}>
              <p className={styles.chapterNumber}>CHAPTER II</p>
              <h2 className={styles.chapterTitle}>Ethical Alchemy</h2>
              <p className={styles.chapterParagraph}>
                We believe that true luxury cannot exist without absolute transparency and ethical responsibility. Every diamond that enters our atelier undergoes a rigorous tracking process conforming to the Kimberley scheme, ensuring conflict-free origin.
              </p>
              <p className={styles.chapterParagraph}>
                Our gold is refined in certified eco-calibrated facilities. By reprocessing high-purity recycled metals, we avoid mining impact while preserving the gold's core crystalline structure—resulting in an alloy that holds its mirror finish longer.
              </p>
            </div>
          </div>

          {/* Chapter III */}
          <div className={styles.chapterRow}>
            <div className={styles.chapterTextCol}>
              <p className={styles.chapterNumber}>CHAPTER III</p>
              <h2 className={styles.chapterTitle}>The Digital Atelier</h2>
              <p className={styles.chapterParagraph}>
                The modern age demands a new approach to craftsmanship. At Aurora, we combine centuries-old metal filing and micro-pavé methods with digital 3D model simulations. Before a single grain of gold is cast, our jewelry is forged in virtual space.
              </p>
              <p className={styles.chapterParagraph}>
                This mathematical precision allows us to optimize the prongs holding each diamond, ensuring that light enters the stone at its perfect angle of refraction, maximizing the fiery color dispersion.
              </p>
            </div>
            <div className={styles.chapterImgCol}>
              <div className={styles.chapterImgWrapper}>
                <img
                  src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=600"
                  alt="Finished luxury ring creation"
                  className={styles.chapterImg}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Full-bleed quote callout */}
        <div className={styles.quoteSection}>
          <div className={styles.quoteWrapper}>
            <p className={styles.quoteText}>
              "True luxury is not just seen; it is felt in the weight of the metal and the fire of the stone as it catches light."
            </p>
            <p className={styles.quoteAuthor}>— The Atelier Director, Aurora Maison</p>
          </div>
        </div>

        {/* Quality Cards Section */}
        <div className={styles.valuesSection}>
          <div className={styles.valuesGrid}>
            <div className={styles.valueCard}>
              <h3 className={styles.valueTitle}>Conflict-Free</h3>
              <p className={styles.valueDesc}>
                Every diamond processed at our Maison is sourced through suppliers complying strictly with the Kimberley Process, ensuring conflict-free operations.
              </p>
            </div>
            <div className={styles.valueCard}>
              <h3 className={styles.valueTitle}>Eco-Refined Gold</h3>
              <p className={styles.valueDesc}>
                We utilize certified recycled gold and platinum to minimize extraction footprint while preserving the metal's core brilliance and molecular structure.
              </p>
            </div>
            <div className={styles.valueCard}>
              <h3 className={styles.valueTitle}>Bespoke Heritage</h3>
              <p className={styles.valueDesc}>
                Your story is forged into the metal. We accommodate custom inscriptions, custom carats, and unique band modifications via direct consultations.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
