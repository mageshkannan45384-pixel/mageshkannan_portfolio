// src/components/Sections/HeroSection.js
import React, { useState } from 'react'; // Added useState
import styles from './HeroSection.module.css';
import { FiChevronRight, FiChevronLeft } from 'react-icons/fi'; 
import AppleIcon from './images/apple_icon.png';
import ArrowIcon from './images/arrow_icon.png';
import IphoneImg from './images/iphone_img.png';

// Component for the left sidebar categories (Unchanged)
const Sidebar = () => (
    <div className={styles.sidebar}>
        <ul>
            <li>Woman’s Fashion <FiChevronRight /></li>
            <li>Men’s Fashion <FiChevronRight /></li>
            <li>Electronics</li>
            <li>Home & Lifestyle</li>
            <li>Medicine</li>
            <li>Sports & Outdoor</li>
            <li>Baby & Toys</li>
            <li>Groceries & Pets</li>
            <li>Health & Beauty</li>
        </ul>
    </div>
);

// Component for the main promotional banner (Updated for Carousel)
const HeroBanner = () => {
    // Dummy data for carousel items (only one item shown for simplicity)
    const items = [1, 2, 3, 4];
    const [activeIndex, setActiveIndex] = useState(0);

    const handleDotClick = (index) => {
        setActiveIndex(index);
    };

    return (
        <div className={styles.heroBanner}>
            <div className={styles.bannerContent}>
                <div className={styles.brand}>
                    <img src={AppleIcon} alt="Apple" className={styles.brandIcon} />
                    iPhone 14 Series
                </div>
                <h2 className={styles.bannerTitle}>Up to 10% off Voucher</h2>
                <a href="#" className={styles.shopNowLink}>Shop Now <img src={ArrowIcon} alt="Shop Now Arrow" className={styles.arrowIcon} /></a>
            </div>
            
            {/* 🍎 iPHONE IMAGE (Absolute positioning, as seen in the design) */}
            <div className={styles.iphoneImageWrapper}>
                {/* Note: This image is large and likely uses object-fit: cover/contain */}
                <img 
                    src={IphoneImg} 
                    alt="iPhone 14 Series" 
                    className={styles.iphoneImage} 
                />
            </div>

            {/* 🔴 CAROUSEL DOTS */}
            <div className={styles.carouselIndicators}>
                {items.map((_, index) => (
                    <span
                        key={index}
                        className={`${styles.dot} ${index === activeIndex ? styles.activeDot : ''}`}
                        onClick={() => handleDotClick(index)}
                    ></span>
                ))}
            </div>
        </div>
    );
};

function HeroSection() {
    return (
        <section className={styles.heroSectionContainer}>
            <Sidebar />
            <div className={styles.divider}></div>
            <HeroBanner />
            {/* Navigation Arrows for the banner are now removed from here, 
                as they were not visible in the hero banner image */}
        </section>
    );
}

export default HeroSection;