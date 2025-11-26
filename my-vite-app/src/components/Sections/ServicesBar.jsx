// src/components/Sections/ServicesBar.js
import React from 'react';
import styles from './ServicesBar.module.css';
import { FaTruck, FaHeadset, FaMoneyBillWave } from 'react-icons/fa'; // Assuming react-icons

// Small reusable component for each service item
const ServiceItem = ({ Icon, title, description }) => (
    <div className={styles.item}>
        <div className={styles.iconCircle}>
            <Icon className={styles.icon} />
        </div>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
    </div>
);

function ServicesBar() {
    return (
        <section className={styles.section}>
            <div className={styles.servicesContainer}>
                <ServiceItem
                    Icon={FaTruck}
                    title="FREE AND FAST DELIVERY"
                    description="Free delivery for all orders over $140"
                />
                <ServiceItem
                    Icon={FaHeadset}
                    title="24/7 CUSTOMER SERVICE"
                    description="Friendly 24/7 customer support"
                />
                <ServiceItem
                    Icon={FaMoneyBillWave}
                    title="MONEY BACK GUARANTEE"
                    description="We return money within 30 days"
                />
            </div>
        </section>
    );
}

export default ServicesBar;