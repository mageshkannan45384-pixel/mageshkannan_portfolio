import React from 'react';
import styles from './Footer.module.css';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaArrowRight } from 'react-icons/fa';

const Column = ({ title, items, children }) => (
  <div className={styles.column}>
    <h3>{title}</h3>
    {items && (
      <ul>
        {items.map((item, index) => <li key={index}><a href="#" style={{color: 'white'}}>{item}</a></li>)}
      </ul>
    )}
    {children}
  </div>
);

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        
        <Column title="Exclusive">
          <p>Subscribe</p>
          <p>Get 10% off your first order</p>
          <div className={styles.emailInputGroup}>
            <input type="email" placeholder="Enter your email" />
            <button className={styles.subscribeButton}><FaArrowRight /></button>
          </div>
        </Column>

        <Column 
          title="Support"
          items={['111 Bijoy sarani, Dhaka, DH 1515, Bangladesh.', 'exclusive@gmail.com', '+88015-88888-9999']}
        />

        <Column 
          title="Account"
          items={['My Account', 'Login / Register', 'Cart', 'Wishlist', 'Shop']}
        />

        <Column 
          title="Quick Link"
          items={['Privacy Policy', 'Terms Of Use', 'FAQ', 'Contact']}
        />

        <Column title="Download App">
            <p>Save $3 with App New User Only</p>
            <div className={styles.appDownload}>
                <div className={styles.appLogos}>
                </div>
            </div>
            <div className={styles.socialLinks}>
                <a href="#" style={{color: 'white'}}><FaFacebookF /></a>
                <a href="#" style={{color: 'white'}}><FaTwitter /></a>
                <a href="#" style={{color: 'white'}}><FaInstagram /></a>
                <a href="#" style={{color: 'white'}}><FaLinkedinIn /></a>
            </div>
        </Column>
      </div>
      
      <div className={styles.copyright}>
        © Copyright Rimel 2022. All right reserved
      </div>
    </footer>
  );
}

export default Footer;