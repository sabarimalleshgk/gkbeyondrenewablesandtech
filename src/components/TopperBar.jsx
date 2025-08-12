import React, { useState, useEffect } from "react";
import { FaEnvelope, FaPhone, FaTwitter, FaInstagram, FaWhatsapp, FaLinkedin, FaLeaf } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

const TopperBar = ({
  email = "contact@gkbeyondrenewables.com",
  phoneNumbers = ["+91 833010178"],
  socialLinks = {
    twitter: "https://x.com/JunaMallesh",
    instagram: "https://www.instagram.com/mallesh_yadavas/",
    whatsapp: "https://wa.me/1888ECOPOWER",
    linkedin: "https://x.com/JunaMallesh",
  },
  bgGradient = "bg-gradient-to-r from-green-700 to-emerald-800",
  textColor = "text-white",
  iconColor = "text-emerald-300",
  hoverColor = "hover:text-amber-200",
}) => {
  const [currentTip, setCurrentTip] = useState(0);
  const ecoTips = [
    "Join the renewable revolution",
    "Switch to renewable energy today!",
    "Reduce your carbon footprint",
    "Solar power saves money and the planet",
    "Wind energy is the future",
    "Every watt counts - go green!",
    "Sustainability starts today",
    "Powering a cleaner tomorrow"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTip((prev) => (prev + 1) % ecoTips.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`w-full ${bgGradient} ${textColor} py-2 px-4 shadow-md`}
    >
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center">
        {/* Left side - Animated eco message */}
        <div className="flex items-center mb-2 md:mb-0">
          <motion.div
            animate={{ rotate: [0, -10, 10, 0] }}
            transition={{ repeat: Infinity, duration: 8 }}
            className="mr-2"
          >
            <FaLeaf className={`text-xl ${iconColor}`} />
          </motion.div>
          <AnimatePresence mode="wait">
            <motion.span
              key={currentTip}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.3 }}
              className="text-xs font-medium"
            >
              {ecoTips[currentTip]}
            </motion.span>
          </AnimatePresence>
        </div>

        {/* Right side - Contact & Social (grouped together) */}
        <div className="flex items-center space-x-4 md:space-x-6">
          {/* Email */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className={`flex items-center cursor-pointer ${hoverColor}`}
            onClick={() => window.location.href = `mailto:${email}`}
          >
            <FaEnvelope className={`mr-1 ${iconColor}`} />
            <span className="text-xs md:text-sm hidden sm:inline">{email}</span>
          </motion.div>

          {/* Phone */}
          <div className="flex space-x-3">
            {phoneNumbers.map((phone, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className={`flex items-center cursor-pointer ${hoverColor}`}
                onClick={() => window.location.href = `tel:${phone.replace(/\s/g, "")}`}
              >
                <FaPhone className={`mr-1 ${iconColor}`} />
                <span className="text-xs md:text-sm hidden sm:inline">{phone}</span>
              </motion.div>
            ))}
          </div>

          {/* Social media with enhanced animations */}
          <div className="flex items-center space-x-3 md:space-x-4 ml-2">
            {Object.entries(socialLinks).map(([platform, url]) => {
              const Icon = 
                platform === 'twitter' ? FaTwitter :
                platform === 'instagram' ? FaInstagram :
                platform === 'whatsapp' ? FaWhatsapp : FaLinkedin;
              
              return (
                <motion.a
                  key={platform}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${iconColor} ${hoverColor}`}
                  whileHover={{ 
                    y: -2,
                    scale: 1.2,
                    color: "#fde68a" // amber-200
                  }}
                  whileTap={{ scale: 0.9 }}
                  aria-label={platform}
                >
                  <Icon size={14} className="hover:drop-shadow-lg" />
                </motion.a>
              );
            })}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default TopperBar;