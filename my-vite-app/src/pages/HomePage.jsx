// src/pages/HomePage.js
import React from 'react';
import TopBar from '../components/Layout/TopBar';
import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';
import HeroSection from '../components/Sections/HeroSection'; // Corrected path
import FlashSales from '../components/Sections/FlashSales';
import CategoryBrowse from '../components/Sections/CategoryBrowse';
import BestSelling from '../components/Sections/BestSelling';
import JBLPromo from '../components/Sections/JBLPromo';
import ExploreProducts from '../components/Sections/ExploreProducts';
import NewArrival from '../components/Sections/NewArrival';
import ServicesBar from '../components/Sections/ServicesBar';

// Ensure this path is correct for your dummy data file
import { flashSaleProducts, bestSellingProducts, exploreProducts } from '../data/products';


function HomePage() {
    return (
        <div className="homepage-container">
            {/* 1. TOP UTILITY BAR (Black background) */}
            <TopBar />

            {/* 2. MAIN HEADER (Logo, Search, Icons) */}
            <Header />
            <hr className="header-divider" />

            {/* 3. MAIN CONTENT AREA */}
            <main>
                {/* SIDEBAR AND HERO BANNER */}
                <HeroSection />
                <hr className="section-separator" /> {/* Use a class for specific styling */}

                {/* FLASH SALES SECTION */}
                <FlashSales products={flashSaleProducts} />
                <hr className="section-separator" /> 

                {/* BROWSE BY CATEGORY */}
                <CategoryBrowse />
                <hr className="section-separator" />

                {/* BEST SELLING PRODUCTS */}
                <BestSelling products={bestSellingProducts} />

                {/* JBL PROMOTIONAL BANNER */}
                <JBLPromo />

                {/* EXPLORE OUR PRODUCTS */}
                <ExploreProducts products={exploreProducts} />

                {/* NEW ARRIVAL / PROMOS */}
                <NewArrival />

                {/* SERVICES BAR (Delivery, Money Back, etc.) */}
                <ServicesBar />

            </main>

            {/* 4. FOOTER */}
            <Footer />
        </div>
    );
}

export default HomePage;