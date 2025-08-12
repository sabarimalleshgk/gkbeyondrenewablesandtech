import React, { useState, useEffect } from 'react';
import { FaTwitter, FaInstagram, FaWhatsapp, FaLinkedin, FaMapMarkerAlt, FaEnvelope, FaPhone, FaLeaf } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

const Footer = () => {
  const [currentTip, setCurrentTip] = useState(0);
  const climateTips = [
    "Join the renewable revolution today!",
    "Every watt counts in our fight against climate change",
    "Sustainable solutions for a greener tomorrow",
    "Switch to renewable energy today!",
    "Reduce your carbon footprint",
    "Solar power saves money and the planet",
    "Powering the future with clean energy"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTip((prev) => (prev + 1) % climateTips.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const socialLinks = {
    twitter: "https://x.com/JunaMallesh",
    instagram: "https://www.instagram.com/mallesh_yadavas/",
    whatsapp: "https://x.com/JunaMallesh",
    linkedin: "https://linkedin.com/company/gkbeyondrenewables"
  };

  const quickLinks = [
    { name: "About Us", path: "/about" },
    { name: "Our Projects", path: "/projects" },
    { name: "Contact Us", path: "/contact" },
    // { name: "Gallery", path: "/gallery" }
  ];

  const services = [
    { name: "Rooftop Solar", path: "/solutions/solar-rooftop" },
    { name: "Remote Monitoring", path: "/solutions/remote-monitoring" },
    { name: "Operation & Maintenance", path: "/solutions/o-and-m" },
    { name: "Solar Street Lamps", path: "/services/street-lamps" }
  ];

  const products = [
    { name: "Solar Street Lamps", path: "/products/solar-products" },
    { name: "IoT Devices", path: "/products/solar-products" },
    { name: "Sensors", path: "/products/sensors" },
    { name: "Solar Panels", path: "/products/solar-products" },
    { name: "Inverters", path: "/products/solar-products" },
    { name: "Solar Equipment", path: "/products/wind-products" }
  ];

  return (
    <footer className="bg-[#2F394D] text-gray-300 pt-16 pb-8 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Floating leaf decorations */}
      <motion.div 
        className="absolute top-10 left-10 text-emerald-400/20 text-4xl pointer-events-none"
        animate={{
          y: [0, -15, 0],
          rotate: [0, 10, -10, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        {/* <FaLeaf /> */}
      </motion.div>
      <motion.div 
        className="absolute top-20 right-16 text-emerald-400/20 text-3xl pointer-events-none"
        animate={{
          y: [0, -20, 0],
          rotate: [0, -15, 15, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
      >
        <FaLeaf />
      </motion.div>

      {/* Rotating climate tips */}
      <div className="max-w-7xl mx-auto mb-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentTip}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="text-center flex justify-center items-center"
          >
            <FaLeaf className="text-emerald-400 mr-3 text-xl" />
            <span className="text-emerald-300 font-medium text-sm sm:text-base">
              {climateTips[currentTip]}
            </span>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Original footer content (unchanged) */}
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Section: Logo & Mission */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:w-1/4 lg:pr-12"
          >
            <img 
              src="/gklogokavya1.jpg" 
              alt="GK Beyond Renewables" 
              className="h-12 w-auto object-contain mb-4"
            />
            <p className="text-sm leading-relaxed text-[#ccd6f6]">
              We are committed to provide safe Residential and industrial solutions to many. The company is operational in the Renewable Energy space focusing on energy optimization and technology customization to endow with economic renewable energy solutions by creating and nurturing network of entrepreneurs; and by doing so, EPC (Engineering Procurement & Construction) is working towards economizing renewables.
            </p>
          </motion.div>

          {/* Middle Sections */}
          <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Quick Links */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-4"
            >
              <h3 className="text-lg font-semibold text-white relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-12 after:h-0.5 after:bg-emerald-400">
                Quick Navigation
              </h3>
              <ul className="space-y-3">
                {quickLinks.map((link, index) => (
                  <motion.li 
                    key={index}
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <a href={link.path} className="text-sm hover:text-emerald-400 transition-colors text-[#a8b2d1]">
                      {link.name}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Services */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="space-y-4"
            >
              <h3 className="text-lg font-semibold text-white relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-12 after:h-0.5 after:bg-emerald-400">
                Our Services
              </h3>
              <ul className="space-y-3">
                {services.map((service, index) => (
                  <motion.li 
                    key={index}
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <a href={service.path} className="text-sm hover:text-emerald-400 transition-colors text-[#a8b2d1]">
                      {service.name}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Products */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="space-y-4"
            >
              <h3 className="text-lg font-semibold text-white relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-12 after:h-0.5 after:bg-emerald-400">
                Our Products
              </h3>
              <ul className="space-y-3">
                {products.map((product, index) => (
                  <motion.li 
                    key={index}
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <a href={product.path} className="text-sm hover:text-emerald-400 transition-colors text-[#a8b2d1]">
                      {product.name}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Right Section: Contact & Social */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="lg:w-1/4 space-y-4"
          >
            <h3 className="text-lg font-semibold text-white relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-12 after:h-0.5 after:bg-emerald-400">
              Contact Us
            </h3>
            <div className="space-y-3 text-[#a8b2d1]">
              <div className="flex items-start">
                <FaMapMarkerAlt className="mt-1 mr-3 flex-shrink-0 text-emerald-400" />
                <p className="text-sm">
                  36/1, 1st Floor, 8th Main,<br />
                  RMV Sadashivanagar Extn, Bangalore
                </p>
              </div>
              <div className="flex items-center">
                <FaEnvelope className="mr-3 text-emerald-400" />
                <a href="mailto:merelygk2000s@gmail.com" className="text-sm hover:text-emerald-400 transition-colors">
                  contact@gkbeyondrenewables.com
                </a>
              </div>
              <div className="flex items-center">
                <FaPhone className="mr-3 text-emerald-400" />
                <a href="tel:+91833010178" className="text-sm hover:text-emerald-400 transition-colors">
                  +91 8333010178
                </a>
              </div>
            </div>

            <div className="pt-4">
              <h4 className="text-md font-medium text-white mb-3 relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-12 after:h-0.5 after:bg-emerald-400">
                Connect With Us
              </h4>
              <div className="flex space-x-4">
                <motion.a
                  href={socialLinks.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -3, scale: 1.2 }}
                  className="text-[#a8b2d1] hover:text-blue-400 transition-colors"
                >
                  <FaTwitter size={18} />
                </motion.a>
                <motion.a
                  href={socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -3, scale: 1.2 }}
                  className="text-[#a8b2d1] hover:text-pink-500 transition-colors"
                >
                  <FaInstagram size={18} />
                </motion.a>
                <motion.a
                  href={socialLinks.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -3, scale: 1.2 }}
                  className="text-[#a8b2d1] hover:text-green-500 transition-colors"
                >
                  <FaWhatsapp size={18} />
                </motion.a>
                <motion.a
                  href={socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -3, scale: 1.2 }}
                  className="text-[#a8b2d1] hover:text-blue-600 transition-colors"
                >
                  <FaLinkedin size={18} />
                </motion.a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Copyright */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="border-t border-gray-700 mt-8 pt-6 text-center text-xs text-[#a8b2d1]"
        >
          © {new Date().getFullYear()} GK Beyond Renewables. All rights reserved.
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;