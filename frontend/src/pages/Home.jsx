import React from 'react';
import Hero from '../components/Hero';
import Freshitems from '../components/Freshitems';
import BestSeller from '../components/BestSeller';
import OurPolicy from '../components/OurPolicy';
import NewsletterBox from '../components/NewsletterBox';

const Home = () => {
    return (
        <div>
            <Hero />
            <Freshitems />
            <BestSeller/>
            <OurPolicy />
            <NewsletterBox />

        </div>
    )
}

export default Home 