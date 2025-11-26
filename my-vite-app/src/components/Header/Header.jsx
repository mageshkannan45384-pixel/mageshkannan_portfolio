// src/components/Header/Header.js
import React from 'react';
import styles from './Header.module.css';
import { FiSearch, FiHeart, FiShoppingCart } from 'react-icons/fi';

function Header() {
  // Replace count numbers with actual state variables if using global state
  const wishlistCount = 4;
  const cartCount = 2;

  return (
    <header className={styles.header}>
      <h1 className={styles.logo}>Exclusive</h1>
      
      <nav className={styles.navLinks}>
        <a href="/" className={styles.navItem}>Home</a>
        <a href="/contact" className={styles.navItem}>Contact</a>
        <a href="/about" className={styles.navItem}>About</a>
        <a href="/signup" className={styles.navItem}>Sign Up</a>
      </nav>

      <div className={styles.utilitySection}>
        <div className={styles.searchBar}>
          <input type="text" placeholder="What are you looking for?" />
          <FiSearch className={styles.searchIcon} />
        </div>
        
        <div className={styles.icons}>
            <div className={styles.iconWrapper}>
                <FiHeart className={styles.icon} />
                {wishlistCount > 0 && <span className={styles.badge}>{wishlistCount}</span>}
            </div>
            <div className={styles.iconWrapper}>
                <FiShoppingCart className={styles.icon} />
                {cartCount > 0 && <span className={styles.badge}>{cartCount}</span>}
            </div>
        </div>
      </div>
    </header>
  );
}

export default Header;