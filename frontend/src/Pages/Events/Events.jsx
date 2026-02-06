import React from 'react'
import { motion } from "framer-motion";

const Events = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="events-container relative min-h-screen bg-black text-white pt-24 px-6"
        >
            <h1 className="text-4xl md:text-6xl font-bold text-center">Events</h1>
        </motion.div>
    )
}

export default Events
