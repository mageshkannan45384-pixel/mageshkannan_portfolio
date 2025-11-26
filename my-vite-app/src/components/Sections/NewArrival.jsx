// src/components/Sections/NewArrival.js
import React from 'react';
import SectionTitle from './SectionTitle';
import styles from './NewArrival.module.css';

// A small component for the smaller promotional cards
const PromoCard = ({ title, subtitle, imageUrl, className }) => (
    <div className={`${styles.promoCard} ${className}`} style={{ backgroundImage: `url(${imageUrl})` }}>
        <div className={styles.textOverlay}>
            <h3 className={styles.cardTitle}>{title}</h3>
            <p className={styles.cardSubtitle}>{subtitle}</p>
            <a href="#" className={styles.shopNowLink}>Shop Now</a>
        </div>
    </div>
);

function NewArrival() {
    return (
        <section className={styles.section}>
            <SectionTitle
                category="Featured"
                title="New Arrival"
                showViewAll={false}
            />

            <div className={styles.gridContainer}>
                {/* Large PS5 Card - 2x Vertical Size */}
                <div className={styles.ps5Card}>
                    <div className={styles.textOverlay}>
                        <h3 className={styles.cardTitle}>PlayStation 5</h3>
                        <p className={styles.cardSubtitle}>Black and White version of the PS5 coming soon.</p>
                        <a href="#" className={styles.shopNowLink}>Shop Now</a>
                    </div>
                </div>

                {/* Right-side Grid - 2x2 */}
                <div className={styles.rightGrid}>
                    <PromoCard
                        title="Woman's Collection"
                        subtitle="Featured woman collection that gives back."
                        imageUrl="images/womens_collection.jpg"
                        className={styles.promoTop}
                    />
                    <PromoCard
                        title="Speakers"
                        subtitle="Amazon wireless speakers."
                        imageUrl="images/speakers.jpg"
                        className={styles.promoBottomLeft}
                    />
                    <PromoCard
                        title="Perfume"
                        subtitle="GUCCI INTENSE OUD EDP"
                        imageUrl="images/perfume.jpg"
                        className={styles.promoBottomRight}
                    />
                </div>
            </div>
        </section>
    );
}

export default NewArrival;