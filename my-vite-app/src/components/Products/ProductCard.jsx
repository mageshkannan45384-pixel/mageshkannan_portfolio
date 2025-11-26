// src/components/Products/ProductCard.js
import React, { useState } from 'react';
import styles from './ProductCard.module.css';
import { FaHeart, FaEye, FaStar, FaRegStar, FaRegStarHalfStroke } from 'react-icons/fa6'; // Assuming react-icons is installed

const ProductCard = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);

  // Function to render stars based on rating
  const renderRatingStars = (rating) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    const stars = [];

    for (let i = 0; i < fullStars; i++) stars.push(<FaStar key={`full-${i}`} className={styles.star} />);
    if (hasHalfStar) stars.push(<FaRegStarHalfStroke key="half" className={styles.star} />);
    for (let i = 0; i < emptyStars; i++) stars.push(<FaRegStar key={`empty-${i}`} className={styles.emptyStar} />);

    return stars;
  };

  return (
    <div
      className={styles.card}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={styles.imageContainer}>
        <img
          src={product.imageUrl}
          alt={product.name}
          className={styles.productImage}
        />

        {/* Discount Badge */}
        {product.discount > 0 && (
          <span className={styles.discountBadge}>-{product.discount}%</span>
        )}

        {/* Action Icons */}
        <div className={styles.actionIcons}>
          <div className={styles.iconCircle} title="Wishlist"><FaHeart /></div>
          <div className={styles.iconCircle} title="Quick View"><FaEye /></div>
        </div>

        {/* Add to Cart Overlay */}
        {isHovered && (
          <button className={styles.addToCartButton}>Add To Cart</button>
        )}
      </div>

      <div className={styles.info}>
        <h3 className={styles.productName}>{product.name}</h3>
        <div className={styles.priceGroup}>
          <span className={styles.currentPrice}>${(product.price * (1 - product.discount / 100)).toFixed(2)}</span>
          {product.discount > 0 && (
            <span className={styles.originalPrice}>${product.price.toFixed(2)}</span>
          )}
        </div>
        <div className={styles.ratingGroup}>
          <div className={styles.stars}>
            {renderRatingStars(product.rating)}
          </div>
          <span className={styles.reviewCount}>({product.reviews})</span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;