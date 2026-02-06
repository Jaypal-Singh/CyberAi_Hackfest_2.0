import React from 'react'
import Hero from './Hero/Hero'
import AboutUs from './AboutUs/AboutUs'
import BirdEyeView from './Bird eye view/BirdEyeView'
import EventHighlights from './EventHighlights/EventHighlights'
import HackathonTracks from './HackathonTracks/HackathonTracks'
import Prizes from './Prizes/Prizes'
import Sponsors from './Home_Sponsors/Sponsors'
import { motion } from "framer-motion";

const SectionWrapper = ({ children }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
        >
            {children}
        </motion.div>
    );
};

const Home = () => {
    return (
        <div>
            <Hero />
            <SectionWrapper><AboutUs /></SectionWrapper>
            <SectionWrapper><BirdEyeView /></SectionWrapper>
            <SectionWrapper><EventHighlights /></SectionWrapper>
            <SectionWrapper><HackathonTracks /></SectionWrapper>
            <SectionWrapper><Prizes /></SectionWrapper>
            <SectionWrapper><Sponsors /></SectionWrapper>
        </div>
    )
}

export default Home
