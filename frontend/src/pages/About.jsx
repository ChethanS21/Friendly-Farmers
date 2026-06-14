import React from 'react';
import Title from '../components/Title';
import { assets } from '../assets/assets';
import NewsLetterBox from '../components/NewsLetterBox';

const About = () => {
    return (
        <div>

            <div className='text-2xl text-center pt-8 border-t'>
                <Title text1={'ABOUT'} text2={'US'} />
            </div>

            <div className='my-10 flex flex-col md:flex-row gap-16'>
                <img className='w-full md:max-w-[450px]' src={assets.about_img} alt='' />
                <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
                    <p>Farmers are the backbone of the country's food supply, and their work is essential to rural development. They are often called "Annadatas" which means "food providers</p>
                    <p>Farmers are people who grow crops as a profession. Various government estimates (Census, Agricultural Census, National Sample Survey assessments, and Periodic Labour Force Surveys) give a different number of farmers in the country ranging from 37 million to 118 million as per the different definitions.</p>
                    <b className='text-gray-800'>Our Mission</b>
                    <p>Our mission is to provide a good quality and healthly products directly from the farmers to customers</p>
                </div>
            </div>

            <div className='text-xl py-4'>
                <Title text1={'WHY'} text2={'CHOOSE US'} />
            </div>

            <div className='flex flex-col md:flex-row text-sm mb-20'>
                <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
                    <b>Quality Assurance:</b>
                    <p className='text-gray-600'>Our products are sourced directly from farmers, ensuring the highest quality and freshness Quality assurance farmers are farmers who follow practices to ensure the quality and safety of their products.These practices can help farmers gain a competitive edge,improve their reputation,and promote sustainability. </p>
                </div>
                <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
                    <b>Convenience:</b>
                    <p className='text-gray-600'>Options include improving nutrient, energy, water and land use efficiency; improving the understanding of soil-plant-water dynamics; increasing farm diversification; supporting agroecological systems, and enhancing biodiversity conservation and use at both field and landscape scales</p>
                </div>
                <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
                    <b>Exceptional Customer Service:</b>
                    <p className='text-gray-600'>Exceptional customer service is when a business provides a positive, helpful, and timely experience for its customers. It involves going above and beyond what customers expect.</p>
                </div>   
            </div>

            <NewsLetterBox />
            
        </div>
        

        
    )
}

export default About 