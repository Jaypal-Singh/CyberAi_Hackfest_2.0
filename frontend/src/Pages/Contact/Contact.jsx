import React from "react";
import { GridBackground } from "../../Components/GridBackground/GridBackground.jsx";
import logo from "../../assets/hakathon_logo/logocrop.png";
import ContactForm from "./ContactForm";
import FAQ from "./FAQ";
import { motion } from "framer-motion";

const Contact = () => {
  return (
    <section className="relative w-full py-20 bg-black" id="contact">
      <GridBackground className="absolute inset-0 z-0 h-full w-full" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Logo */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 flex flex-col items-center mb-16 mt-10 space-y-4"
        >
          <div className="flex items-center gap-6">
            <img
              src={logo}
              alt="Ingenium 2026"
              className="h-[170px] md:h-[210px] object-contain mb-2  rounded-xl p-2"
            />
          </div>
        </motion.header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          {/* Contact Form Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <ContactForm />
          </motion.div>

          {/* FAQ Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <FAQ />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
