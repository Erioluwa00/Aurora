import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import styles from "./Home.module.css";
import gsap from "gsap";
import { ArrowRight, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { useProductsList } from "../hooks/useProducts";
import { ProductCard } from "../components/ProductCard";

const featuredCollections = [
  {
    name: "RINGS",
    slug: "rings",
    image: "https://img-edg.joomcdn.net/e995847c4a01196b8215c5e7e850041a47df80e1_1024_1024.jpeg",
    tagline: "ELEGANT STATEMENTS",
  },
  {
    name: "NECKLACES",
    slug: "necklaces",
    image: "https://img.ltwebstatic.com/images3_spmp/2024/03/21/bd/17109890788af1d31991455d2fb018b694140ad51a_thumbnail_900x.webp",
    tagline: "CURATED DROPLETS",
  },
  {
    name: "EARRINGS",
    slug: "earrings",
    image: "https://i.ytimg.com/vi/nbTp2J6YJdQ/maxresdefault.jpg",
    tagline: "RADIANT CASCADES",
  },
  {
    name: "BRACELETS",
    slug: "bracelets",
    image: "https://i.pinimg.com/originals/db/cf/82/dbcf823bcbee2d3be16a676e763d92cf.jpg",
    tagline: "GOLDEN WRAPS",
  },
];

const testimonials = [
  {
    quote: "The quality of the diamond is breathtaking. Aurora's craftsmanship rivals the finest legacy brands in Paris. It feels like wearing high art.",
    author: "Adola O.",
    rating: 5,
  },
  {
    quote: "My custom serpent bangle is a masterpiece. The customer support on WhatsApp made the ordering experience extremely personalized and smooth.",
    author: "Chinyere K.",
    rating: 5,
  },
  {
    quote: "I bought the Maison Royal Emerald Set for our anniversary. The design is absolutely premium, and the weight of the platinum feels solid and luxurious.",
    author: "Tunde A.",
    rating: 5,
  },
];

export const Home: React.FC = () => {
  const { data: products } = useProductsList();

  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const modelRef = useRef<HTMLDivElement>(null);
  
  // States for interactive elements
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  // Minimum swipe distance (in px)
  const minSwipeDistance = 50;

  const handlePrev = () => {
    setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleNext = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;
    if (isLeftSwipe) {
      handleNext();
    } else if (isRightSwipe) {
      handlePrev();
    }
  };

  // Auto-play testimonials
  useEffect(() => {
    if (isHovering) return;
    const timer = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isHovering, activeTestimonial]);

  // Parallax / Mouse effect on Hero
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const moveX = (clientX - window.innerWidth / 2) * 0.02;
      const moveY = (clientY - window.innerHeight / 2) * 0.02;

      gsap.to(modelRef.current, {
        x: moveX * 1.5,
        y: moveY * 1.5,
        duration: 0.8,
        ease: "power2.out",
      });

      gsap.to(titleRef.current, {
        x: -moveX * 0.8,
        y: -moveY * 0.8,
        duration: 0.8,
        ease: "power2.out",
      });
    };

    hero.addEventListener("mousemove", handleMouseMove);

    // Initial load animation for page elements
    gsap.fromTo(
      `.${styles.collectionCard}`,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: `.${styles.collectionsSection}`,
          start: "top 80%",
        },
      }
    );

    return () => {
      hero.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);




  return (
    <div className={styles.homeContainer}>
      {/* 1. HERO SECTION */}
      <section ref={heroRef} className={styles.heroSection}>
        <div className={styles.heroBgTitle} ref={titleRef}>
          AURORA
        </div>
        <div className={styles.heroGrid}>
          <div className={styles.heroTextContainer}>
            <p className={styles.heroSubtitle}>MAISON DE HAUTE JOAILLERIE</p>
            <h2 className={styles.heroTitle}>
              Eternal Sparkle,<br />Bespoke Heritage.
            </h2>
            <p className={styles.heroDesc}>
              Explore our curated selection of conflict-free diamonds and hand-refined solid gold jewelry designed for the modern connoisseur.
            </p>
            <Link to="/shop" className="luxury-btn luxury-btn-gold">
              EXPLORE COLLECTION <ArrowRight size={14} style={{ marginLeft: "8px" }} />
            </Link>
          </div>

          <div className={styles.heroImageContainer}>
            <div className={styles.modelImageWrapper} ref={modelRef}>
              <img
                src="https://i.pinimg.com/736x/e9/64/37/e96437871e84aaef8c51c0c031061068.jpg"
                alt="Model wearing luxury jewelry"
                className={styles.modelImg}
              />
              <div className={styles.productBadge}>
                <span className={styles.badgeLine} />
                <div>
                  <p className={styles.badgeLabel}>FEATURED</p>
                  <p className={styles.badgeVal}>2.0CT SOLITAIRE</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURED CATEGORIES SECTION */}
      <section className={styles.collectionsSection}>
        <div className="container">
          <p className={styles.sectionSubtitle}>CURATED SPACES</p>
          <h3 className={styles.sectionTitle}>Featured Collections</h3>
          
          <div className={styles.collectionsGrid}>
            {featuredCollections.map((col) => (
              <Link
                key={col.slug}
                to={`/shop?category=${col.slug}`}
                className={styles.collectionCard}
              >
                <div className={styles.collectionImageWrapper}>
                  <img src={col.image} alt={col.name} className={styles.collectionImg} />
                  <div className={styles.collectionOverlay}>
                    <p className={styles.cardTagline}>{col.tagline}</p>
                    <h4 className={styles.cardName}>{col.name}</h4>
                    <span className={styles.shopBtn}>
                      VIEW PIECES <ArrowRight size={12} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. NEW ARRIVALS */}
      <section className={styles.arrivalsSection}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <div>
              <p className={styles.sectionSubtitle}>LATEST CREATIONS</p>
              <h3 className={styles.sectionTitle}>The New Arrivals</h3>
            </div>
            <Link to="/shop" className={styles.viewAllLink}>
              VIEW ALL CREATIONS <ArrowRight size={14} />
            </Link>
          </div>

          <div className={styles.arrivalsSlider}>
            {products?.filter(p => p.newArrival).slice(0, 4).map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. BRAND STORY / CRAFTSMANSHIP */}
      <section className={styles.craftsmanshipSection}>
        <div className="container">
          <div className={styles.craftsmanshipGrid}>
            <div className={styles.craftsmanshipImgCol}>
              <div className={styles.craftsmanshipImgWrapper}>
                <img
                  src="https://m.media-amazon.com/images/S/al-na-9d5791cf-3faf/c2b075b9-9892-4721-85d3-24aa7cfe3083.jpg"
                  alt="Fine jewelry crafting process"
                  className={styles.craftImg}
                />
              </div>
            </div>
            <div className={styles.craftsmanshipTextCol}>
              <p className={styles.sectionSubtitle}>MAISON VALUES</p>
              <h3 className={styles.sectionTitle}>The Art of Fine Craftsmanship</h3>
              <p className={styles.storyText}>
                Every design at Aurora is conceived as a work of wearable sculpture. Our master goldsmiths work with conflict-free stones and eco-certified refined gold, blending centuries-old filigree and micro-pavé techniques with cutting-edge 3D model calibrations.
              </p>
              <p className={styles.storyText}>
                We select only diamonds with VVS1 clarity or higher, ensuring the dispersion of light is optimized to project unparalleled fiery brilliance.
              </p>
              <Link to="/about" className="luxury-btn">
                OUR HERITAGE
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. TESTIMONIALS */}
      <section className={styles.testimonialsSection}>
        <div className="container">
          <div className={styles.testimonialsWrapper}>
            <p className={styles.sectionSubtitle} style={{ textAlign: "center" }}>CLIENT DIALOGUES</p>
            <h3 className={styles.sectionTitle} style={{ textAlign: "center", marginBottom: "40px" }}>
              Echoes of Luxury
            </h3>

            <div 
              className={styles.testimonialSliderContainer}
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
              onTouchStart={onTouchStart}
              onTouchMove={onTouchMove}
              onTouchEnd={onTouchEnd}
            >
              {/* Prev Button */}
              <button 
                className={styles.sliderNavBtn} 
                onClick={handlePrev} 
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={20} />
              </button>

              {/* Slider Viewport */}
              <div className={styles.testimonialViewport}>
                <div 
                  className={styles.testimonialTrack} 
                  style={{ transform: `translateX(-${activeTestimonial * 100}%)` }}
                >
                  {testimonials.map((item, index) => (
                    <div key={index} className={styles.testimonialSlide}>
                      <div className={styles.testimonialQuote}>
                        <p>"{item.quote}"</p>
                        <div className={styles.authorMeta}>
                          <span className={styles.authorName}>{item.author}</span>
                          <span className={styles.divider}>|</span>
                          <div className={styles.stars}>
                            {Array.from({ length: item.rating }).map((_, i) => (
                              <Star key={i} size={12} fill="var(--gold)" color="var(--gold)" />
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Next Button */}
              <button 
                className={styles.sliderNavBtn} 
                onClick={handleNext} 
                aria-label="Next testimonial"
              >
                <ChevronRight size={20} />
              </button>
            </div>

            <div className={styles.testimonialDots}>
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  className={`${styles.dotBtn} ${activeTestimonial === i ? styles.activeDot : ""}`}
                  onClick={() => setActiveTestimonial(i)}
                  aria-label={`View testimonial ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. INSTAGRAM lifestyle LIGHTBOX GALLERY */}
      <section className={styles.instagramSection}>
        <div className="container">
          <p className={styles.sectionSubtitle} style={{ textAlign: "center" }}>LIFESTYLE VISIONS</p>
          <h3 className={styles.sectionTitle} style={{ textAlign: "center", marginBottom: "48px" }}>
            The Maison on Instagram
          </h3>
          
          <div className={styles.instagramGrid}>
            {[
              "https://img.joomcdn.net/bf2580aad0f8827a598b2e1fe8cb43b326465e5f_original.jpeg",
              "https://img.joomcdn.net/e038308bc8245c066aff8809a841b00d95b5582d_original.jpeg",
              "https://img-edg.joomcdn.net/673a2e96909b205359030613880b190e30099684_original.jpeg",
              "https://ir.ozone.ru/s3/multimedia-1-x/7611338301.jpg",
            ].map((imgUrl, i) => (
              <div key={i} className={styles.instagramCard}>
                <img src={imgUrl} alt={`Maison lifestyle image ${i + 1}`} />
                <div className={styles.instagramHover}>
                  <p>@AURORA.FINEJEWELRY</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. NEWSLETTER */}
      <section className={styles.newsletterSection}>
        <div className="container">
          <div className={styles.newsletterCard}>
            <p className={styles.newsletterSubtitle}>JOIN THE CLUB</p>
            <h3 className={styles.newsletterTitle}>Maison Private Invitation</h3>
            <p className={styles.newsletterDesc}>
              Subscribe to obtain immediate notifications of private previews, bespoke drops, and custom design slots.
            </p>
            <form className={styles.newsletterForm} onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="YOUR EMAIL ADDRESS"
                className={styles.newsletterInput}
              />
              <button type="submit" className="luxury-btn luxury-btn-gold">
                SUBSCRIBE
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};
