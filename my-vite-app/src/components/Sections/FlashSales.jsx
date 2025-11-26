// src/components/Sections/FlashSales.js
import React from 'react';
import SectionTitle from './SectionTitle';
import ProductCard from '../Products/ProductCard';
import CountdownTimer from '../Utility/CountdownTimer'; // Assumed component
import styles from './FlashSales.module.css';

// Dummy data for example
const flashSaleProducts = [
    { id: 1, name: "Havit HV-G92 Gamepad", price: 160, rating: 4.5, reviews: 88, imageUrl: "images/gamepad.jpg", discount: 40 },
    { id: 2, name: "RGB Liquid Cooler", price: 170, rating: 5, reviews: 120, imageUrl: "images/cooler.jpg", discount: 30 },
    // ... add 2 more products
];

function FlashSales({ products = flashSaleProducts }) {
    // Target time for the sale (e.g., 2 days from now)
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 2);

    return (
        <section className={styles.section}>
            <SectionTitle
                category="Today's"
                title="Flash Sales"
                showViewAll={false}
            >
                <CountdownTimer targetDate={targetDate} />
            </SectionTitle>

            <div className={styles.productCarousel}>
                {products.slice(0, 4).map(product => (
                    <ProductCard key={product.id} product={product} />
                ))}

                {/* Navigation arrows would go here */}
                {/* <div className={styles.arrowContainer}>...</div> */}
            </div>

        </section>
    );
}

export default FlashSales;