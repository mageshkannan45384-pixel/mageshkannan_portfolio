// src/components/Sections/JBLPromo.js
import React from 'react';
import styles from './JBLPromo.module.css';

function JBLPromo() {
    return (
        <section className={styles.section}>
            <div className={styles.promoContent}>

                {/* Text and Button area */}
                <div className={styles.textBlock}>
                    <p className={styles.category}>Categories</p>
                    <h2 className={styles.title}>Enhance Your Music Experience</h2>

                    <div className={styles.timer}>
                        {/* Placeholder for small, static timer dots/blocks */}
                        <div className={styles.timerBlock}>
                            <span className={styles.value}>23</span>
                            <span className={styles.label}>Hours</span>
                        </div>
                        <div className={styles.timerBlock}>
                            <span className={styles.value}>05</span>
                            <span className={styles.label}>Days</span>
                        </div>
                        <div className={styles.timerBlock}>
                            <span className={styles.value}>59</span>
                            <span className={styles.label}>Minutes</span>
                        </div>
                        <div className={styles.timerBlock}>
                            <span className={styles.value}>35</span>
                            <span className={styles.label}>Seconds</span>
                        </div>
                        {/* ... other timer blocks */}
                    </div>

                    <button className={styles.buyNowButton}>Buy Now</button>
                </div>

                {/* Speaker Image is set as background in CSS for optimal blending */}
            </div>
        </section>
    );
}

export default JBLPromo;