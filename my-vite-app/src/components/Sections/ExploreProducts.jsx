// src/components/Sections/ExploreProducts.js
import React from 'react';
import SectionTitle from './SectionTitle';
import ProductCard from '../Products/ProductCard';
import styles from './ExploreProducts.module.css';

// Dummy data
const exploreProducts = [
    { id: 20, name: "Breed Dry Dog Food", price: 100, rating: 5, reviews: 35, imageUrl: "images/food.jpg", discount: 0 },
    { id: 21, name: "Small Camera", price: 700, rating: 4.5, reviews: 20, imageUrl: "images/small_camera.jpg", discount: 0 },
    { id: 22, name: "Tablet Pro", price: 1500, rating: 4.2, reviews: 10, imageUrl: "images/tablet.jpg", discount: 0 },
    { id: 23, name: "Perfume Set", price: 120, rating: 4.8, reviews: 90, imageUrl: "images/perfume_set.jpg", discount: 0 },
    // ... add more products
];

function ExploreProducts({ products = exploreProducts }) {
    return (
        <section className={styles.section}>
            <SectionTitle
                category="Our Products"
                title="Explore Our Products"
                showViewAll={true}
            />

            {/* Product Grid - Note: This section might be a full grid, not a carousel,
          based on the image, so we'll use a CSS Grid layout. */}
            <div className={styles.productGrid}>
                {products.slice(0, 8).map(product => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>

            {/* View All Button is rendered by SectionTitle, but if you want one centered below the grid: */}
            {/* <div className={styles.centeredButtonContainer}>
          <button className={styles.centeredViewAll}>View All Products</button>
      </div> */}

        </section>
    );
}

export default ExploreProducts;