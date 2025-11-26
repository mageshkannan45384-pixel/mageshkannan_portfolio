// src/components/Sections/BestSelling.js
import React from 'react';
import SectionTitle from './SectionTitle';
import ProductCard from '../Products/ProductCard';
import styles from './BestSelling.module.css';

// Dummy data for example (Assume this is passed via props or fetched)
const dummyBestSellingProducts = [
    { id: 10, name: "The North Coat", price: 360, rating: 4.9, reviews: 65, imageUrl: "images/coat.jpg", discount: 0 },
    { id: 11, name: "Gucci Duffle Bag", price: 1160, rating: 4.5, reviews: 120, imageUrl: "images/duffle_bag.jpg", discount: 0 },
    { id: 12, name: "Canon DSLR Camera", price: 980, rating: 4.0, reviews: 200, imageUrl: "images/camera.jpg", discount: 0 },
    { id: 13, name: "Dog Food/Treats", price: 500, rating: 5, reviews: 15, imageUrl: "images/dog_food.jpg", discount: 0 },
    // You'd add more products here to make it scrollable
];

function BestSelling({ products = dummyBestSellingProducts }) {
  return (
    <section className={styles.section}>
      <SectionTitle 
        category="This Month" 
        title="Best Selling Products" 
        showViewAll={true} // It has the red "View All" button
      />
      
      <div className={styles.productCarousel}>
        {/* Render Product Cards for the top 4/5 items */}
        {products.slice(0, 5).map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

    </section>
  );
}

export default BestSelling;