// src/components/Sections/CategoryBrowse.js
import React from 'react';
import SectionTitle from './SectionTitle';
import { IoIosPhonePortrait, IoMdLaptop, IoMdCamera, IoMdMusicalNote } from 'react-icons/io';
import { FaGamepad, FaFlask } from 'react-icons/fa';
import styles from './CategoryBrowse.module.css';

// Data for the category cards
const categories = [
    { name: "Phones", icon: IoIosPhonePortrait },
    { name: "Computers", icon: IoMdLaptop },
    { name: "SmartWatch", icon: FaFlask }, // Placeholder icon
    { name: "Camera", icon: IoMdCamera },
    { name: "HeadPhones", icon: IoMdMusicalNote },
    { name: "Gaming", icon: FaGamepad },
];

const CategoryCard = ({ name, Icon }) => (
    <div className={styles.card}>
        <Icon className={styles.icon} />
        <p className={styles.name}>{name}</p>
    </div>
);

function CategoryBrowse() {
    return (
        <section className={styles.section}>
            <SectionTitle
                category="Categories"
                title="Browse By Category"
                showViewAll={false}
            />

            <div className={styles.categoryGrid}>
                {categories.map((cat, index) => (
                    <CategoryCard key={index} name={cat.name} Icon={cat.icon} />
                ))}
            </div>

            <hr className={styles.sectionDivider} />

        </section>
    );
}

export default CategoryBrowse;