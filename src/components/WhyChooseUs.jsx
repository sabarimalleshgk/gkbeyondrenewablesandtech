import React from "react";
import { motion } from "framer-motion";

const cards = [
  {
    title: "End-to-End Solutions",
    desc: "From design to installation, we offer complete renewable energy systems tailored to your needs.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
      </svg>
    ),
  },
  {
    title: "High Efficiency",
    desc: "We use cutting-edge solar panels and turbines to deliver maximum output with minimal footprint.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
        <path d="M3.27 6.96L12 12.01l8.73-5.05"></path>
        <path d="M12 22.08V12"></path>
      </svg>
    ),
  },
  {
    title: "Smart Battery Storage",
    desc: "Store your energy and use it when you need it most with our intelligent battery systems.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="16" height="10" rx="2" ry="2"></rect>
        <line x1="22" y1="11" x2="22" y2="13"></line>
        <line x1="6" y1="11" x2="6" y2="13"></line>
        <line x1="10" y1="11" x2="10" y2="13"></line>
      </svg>
    ),
  },
  {
    title: "Real-Time Monitoring",
    desc: "Track your energy production and savings through intuitive dashboards and apps.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="20" x2="12" y2="10"></line>
        <line x1="18" y1="20" x2="18" y2="4"></line>
        <line x1="6" y1="20" x2="6" y2="16"></line>
      </svg>
    ),
  },
  {
    title: "Eco-Friendly Materials",
    desc: "We prioritize recyclable, durable, and sustainable components for long-term impact.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2"></path>
      </svg>
    ),
  },
  {
    title: "Exceptional Support",
    desc: "Our dedicated support team ensures smooth operation and answers your queries anytime.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
        <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
      </svg>
    ),
  },
];

// Animation variants
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

const cardHover = {
  hover: {
    y: -8,
    boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
    transition: {
      duration: 0.3,
      ease: "easeOut",
    }
  }
};

const iconHover = {
  hover: {
    rotate: 12,
    scale: 1.1,
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 10
    }
  }
};

const WhyChooseUs = () => {
  return (
    <section className="relative bg-gradient-to-br from-gray-50 to-gray-100 py-24 px-4 sm:px-8 lg:px-24 overflow-hidden">
      {/* Enhanced Animated Background Effects */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Gradient background */}
        <motion.div 
          className="absolute -top-32 left-1/2 w-[120%] h-[120%] -translate-x-1/2 bg-gradient-to-tr from-green-200 via-transparent to-blue-200 opacity-30 rounded-full"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          transition={{
            repeat: Infinity,
            repeatType: "reverse",
            duration: 8,
            ease: "easeInOut"
          }}
        />
        
        {/* Floating circles */}
        <motion.div 
          className="absolute top-1/3 left-[10%] w-72 h-72 bg-green-200 opacity-20 rounded-full blur-xl"
          initial={{ y: 0, x: 0 }}
          animate={{ y: [0, -40, 0], x: [0, 20, 0] }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        <motion.div 
          className="absolute bottom-10 right-[15%] w-80 h-80 bg-blue-300 opacity-20 rounded-full blur-xl"
          initial={{ y: 0, x: 0 }}
          animate={{ y: [0, 30, 0], x: [0, -20, 0] }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        />
        
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: "linear-gradient(to right, #9ca3af 1px, transparent 1px), linear-gradient(to bottom, #9ca3af 1px, transparent 1px)",
          backgroundSize: "40px 40px"
        }} />
      </div>

      {/* Title with enhanced animation */}
      <motion.div
        className="text-center mb-16 relative z-10"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <motion.h2 
          className="text-4xl md:text-5xl font-bold text-green-800 mb-4"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          Why Choose Us?
        </motion.h2>
        <motion.p 
          className="text-gray-600 max-w-2xl mx-auto text-lg md:text-xl"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          We are revolutionizing the renewable energy landscape with a focus on sustainability, innovation, and customer empowerment.
        </motion.p>
      </motion.div>

      {/* Enhanced Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
        {cards.map((card, idx) => (
          <motion.div
            key={idx}
            custom={idx}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            whileHover="hover"
            variants={{
              hidden: fadeUp.hidden,
              visible: fadeUp.visible(idx),
              hover: cardHover.hover
            }}
            className="group relative rounded-xl bg-white p-8 text-center border border-gray-200 shadow-sm hover:border-green-300 transition-colors duration-300 overflow-hidden"
          >
            {/* Hover background effect */}
            <motion.div 
              className="absolute inset-0 bg-gradient-to-br from-green-50 to-blue-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
            />
            
            {/* Icon with enhanced animation */}
            <motion.div 
              className="mx-auto flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-br from-green-600 to-green-800 text-white mb-6 relative z-10"
              variants={iconHover}
              whileHover="hover"
            >
              {card.icon}
            </motion.div>

            {/* Title + Description */}
            <div className="relative z-10">
              <motion.h3 
                className="text-gray-800 group-hover:text-green-800 text-xl font-semibold mb-4 transition-colors duration-300"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                {card.title}
              </motion.h3>
              <motion.p 
                className="text-gray-500 group-hover:text-gray-700 transition-colors duration-300"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                {card.desc}
              </motion.p>
            </div>
            
            {/* Subtle shine effect on hover */}
            <div className="absolute inset-0 overflow-hidden rounded-xl">
              <div className="absolute -inset-y-full -left-20 w-40 transform group-hover:rotate-12 group-hover:translate-x-60 transition-all duration-700 bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0 group-hover:opacity-100" />
            </div>
          </motion.div>
        ))}
      </div>
      
      {/* Floating decorative elements */}
      <motion.div 
        className="absolute top-20 left-10 w-6 h-6 rounded-full bg-green-400 opacity-20 z-0"
        initial={{ y: 0 }}
        animate={{ y: [0, -20, 0] }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div 
        className="absolute bottom-32 right-16 w-8 h-8 rounded-full bg-blue-400 opacity-20 z-0"
        initial={{ y: 0 }}
        animate={{ y: [0, 15, 0] }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
      />
    </section>
  );
};

export default WhyChooseUs;






