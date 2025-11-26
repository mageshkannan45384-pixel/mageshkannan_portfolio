// src/components/Layout/TopBar.js
import React from 'react';
import styles from './TopBar.module.css';
import { FiChevronDown } from 'react-icons/fi';

function TopBar() {
  return (
    <div className={styles.topBar}>
      <div className={styles.announcement}>
        Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%! 
        <span className={styles.shopNow}> ShopNow</span>
      </div>
      <div className={styles.languageSelector}>
        English
        <FiChevronDown className={styles.dropdownIcon} />
      </div>
    </div>
  );
}

export default TopBar;