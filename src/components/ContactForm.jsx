import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMapPin, FiPhone, FiMail, FiWind, FiSun, FiMonitor, FiTool, FiHome, FiMap, FiCheck, FiZap } from 'react-icons/fi';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    systemSize: '',
    message: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [co2Saved, setCo2Saved] = useState(0);
  const formRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const statsRef = useRef(null);
  const [statsInView, setStatsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const statsObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsInView(true);
        }
      },
      { threshold: 0.2 }
    );

    if (formRef.current) {
      observer.observe(formRef.current);
    }

    if (statsRef.current) {
      statsObserver.observe(statsRef.current);
    }

    return () => {
      if (formRef.current) {
        observer.unobserve(formRef.current);
      }
      if (statsRef.current) {
        statsObserver.unobserve(statsRef.current);
      }
    };
  }, []);

  // Renewable energy project types
  const projectTypes = [
    { id: 'maintenance', name: 'Operation & Maintenance', icon: <FiTool className="text-xl" />, color: 'from-amber-500 to-amber-600' },
    { id: 'monitoring', name: 'Remote Monitoring', icon: <FiMonitor className="text-xl" />, color: 'from-blue-500 to-blue-600' },
    { id: 'ground', name: 'Ground Mounting', icon: <FiSun className="text-xl" />, color: 'from-green-500 to-green-600' },
    { id: 'rooftop', name: 'Rooftop Installation', icon: <FiHome className="text-xl" />, color: 'from-teal-500 to-teal-600' },
    { id: 'survey', name: 'Site Survey', icon: <FiMap className="text-xl" />, color: 'from-indigo-500 to-indigo-600' },
  ];

  // System size options
  const systemSizes = [
    { id: 'small', name: 'Small (< 10 kW)', description: 'Residential homes, small businesses' },
    { id: 'medium', name: 'Medium (10-50 kW)', description: 'Large homes, commercial buildings' },
    { id: 'large', name: 'Large (50-500 kW)', description: 'Industrial facilities, farms' },
    { id: 'utility', name: 'Utility Scale (> 500 kW)', description: 'Solar farms, community projects' },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Calculate random CO2 savings based on system size
    const savingsMap = {
      small: 2.4,
      medium: 12.8,
      large: 64.2,
      utility: 320.5
    };
    
    const saved = savingsMap[formData.systemSize] || 5.7;
    setCo2Saved(saved);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({ 
        name: '', 
        email: '', 
        phone: '', 
        projectType: '', 
        systemSize: '',
        message: '' 
      });
      
      // Reset success message
      setTimeout(() => setSubmitSuccess(false), 8000);
    }, 1800);
  };

  // Background animations
  const bgVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        duration: 1,
        staggerChildren: 0.1
      }
    }
  };

  // Floating element animations
  const floatVariants = {
    float: {
      y: [0, -20, 0],
      transition: {
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  // Wind turbine animation
  const turbineVariants = {
    spin: {
      rotate: 360,
      transition: {
        duration: 8,
        repeat: Infinity,
        ease: "linear"
      }
    }
  };

  // Stats animation variants
  const statsContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const statItem = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[url('/contact1.jpg')] bg-cover bg-center bg-no-repeat bg-blend-overlay ">
      {/* Animated Background Elements */}
      <motion.div 
        className="absolute inset-0 bg-gradient-to-br from-teal-900/5 to-cyan-800/5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      />
      
      {/* Floating Solar Panels */}
      <motion.div
        className="absolute top-1/4 left-[15%] w-16 h-16 bg-yellow-400 rounded-lg shadow-lg opacity-20"
        variants={floatVariants}
        animate="float"
      />
      <motion.div
        className="absolute top-1/3 right-[20%] w-10 h-10 bg-amber-400 rounded-lg shadow-lg opacity-30"
        variants={floatVariants}
        animate="float"
        style={{ rotate: "45deg" }}
      />
      <motion.div
        className="absolute bottom-1/4 left-1/3 w-14 h-14 bg-yellow-300 rounded-lg shadow-lg opacity-25"
        variants={floatVariants}
        animate="float"
      />
      
      {/* Animated Wind Turbines */}
      <motion.div 
        className="absolute top-[20%] right-[15%] flex flex-col items-center"
        variants={turbineVariants}
        animate="spin"
      >
        <div className="w-4 h-24 bg-gray-100 rounded-t-md"></div>
        <div className="w-3 h-3 bg-gray-700 rounded-full"></div>
      </motion.div>
      
      <motion.div 
        className="absolute bottom-[25%] left-[10%] flex flex-col items-center"
        variants={turbineVariants}
        animate="spin"
      >
        <div className="w-3 h-16 bg-gray-100 rounded-t-md"></div>
        <div className="w-2 h-2 bg-gray-700 rounded-full"></div>
      </motion.div>
      
      {/* Enhanced Page Header with Background */}
      <div 
        className="relative h-95 w-full flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: "url('gkreclientbg.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      >
        <div className="relative inset-0 bg-gradient-to-r from-teal-900/90 to-cyan-800/90"></div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, type: "spring" }}
          className="relative z-10 text-center px-4"
        >
          <motion.h1 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-6xl font-bold text-white mb-4"
          >
            Power Your Future
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-xl text-cyan-100 max-w-3xl mx-auto"
          >
            Connect with our renewable energy experts to start your sustainable journey
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-8"
          >
            <a 
              href="#contact-form" 
              className="inline-block px-8 py-3 bg-cyan-500 hover:bg-cyan-600 text-white font-semibold rounded-full shadow-lg transition-all hover:shadow-xl"
            >
              Contact Our Team
            </a>
          </motion.div>
        </motion.div>
        
        {/* Enhanced floating elements in header */}
        <motion.div
          className="absolute top-1/3 left-1/4 w-8 h-8 bg-white/30 rounded-full"
          animate={{ 
            y: [0, -30, 0],
            x: [0, 20, 0]
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute top-1/2 right-1/3 w-6 h-6 bg-yellow-300/40 rounded-full"
          animate={{ 
            y: [0, -40, 0],
            x: [0, -15, 0]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5
          }}
        />
        
        {/* Animated sun rays */}
        <motion.div
          className="absolute top-1/4 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-yellow-400/20 rounded-full"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.4, 0.8, 0.4]
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        {/* Animated energy waves */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-cyan-400/20 to-transparent"
          animate={{
            height: ["16px", "24px", "16px"]
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>
      
      {/* Stats Section */}
      <div ref={statsRef} className="py-16 bg-[url('wind.jpg')] bg-cover bg-center bg-no-repeat bg-gradient-to-b from-teal-50 to-cyan-50">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={statsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-600">
               Our Renewable Impact</h2>

            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-lg max-w-3xl mx-auto">
               <p className="text-xl font-semibold text-transparent bg-clip-text bg-gradient-to-r bg-gradient-to-r from-rose-400 to-amber-400 text-center">
                We're proud to contribute to a sustainable future through our renewable energy solutions
              </p>
            </div>



          </motion.div>
          
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
            variants={statsContainer}
            initial="hidden"
            animate={statsInView ? "show" : "hidden"}
          >
            {[
              { value: '24,583', label: 'Tons of CO₂ Prevented', icon: <FiZap className="text-2xl text-green-500" /> },
              { value: '402,000+', label: 'Equivalent Trees Planted', icon: <FiSun className="text-2xl text-green-500" /> },
              { value: '98%', label: 'Customer Satisfaction', icon: <FiCheck className="text-2xl text-green-500" /> },
              { value: '24/7', label: 'Monitoring Support', icon: <FiMonitor className="text-2xl text-green-500" /> }
            ].map((stat, index) => (
              <motion.div 
                key={index}
                variants={statItem}
                className="bg-white p-6 rounded-xl shadow-lg text-center border border-gray-100 hover:shadow-xl transition-all"
                whileHover={{ y: -5 }}
              >
                <div className="flex justify-center mb-3">{stat.icon}</div>
                <div className="text-3xl font-bold text-green-600 mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
      
      {/* Main Content */}
      <div id="contact" className="max-w-7xl mx-auto px-4 py-16">
        {/* Contact Form Section */}
        <motion.div 
          id="contact-form"
          ref={formRef}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ 
            duration: 0.8, 
            type: "spring", 
            bounce: 0.4 
          }}
          className="relative bg-white rounded-2xl shadow-2xl overflow-hidden"
        >
          {/* Climate impact visualization */}
          <motion.div 
            className="h-1.5 bg-gradient-to-r from-red-500 via-yellow-400 to-green-500"
            initial={{ width: "30%" }}
            animate={{ width: submitSuccess ? "100%" : "30%" }}
            transition={{ duration: 2, ease: "easeInOut" }}
          />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
            {/* Left - Information Panel */}
            <motion.div
              className="bg-gradient-to-br from-teal-800 to-cyan-900 p-8 text-white"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <motion.h2 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-3xl font-bold mb-6"
              >
                Sustainable Solutions for Tomorrow
              </motion.h2>
              
              <motion.div
                variants={bgVariants}
                initial="hidden"
                animate="visible"
                className="space-y-6"
              >
                <motion.div 
                  className="flex items-start"
                  variants={bgVariants}
                >
                  <div className="bg-teal-700/50 p-3 rounded-full mr-4">
                    <FiMapPin className="text-xl" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Global Headquarters</h3>
                    <p className="text-cyan-100">36/1, 1st Floor, 8th Main, Near Post Office,RMV Sadashivanagar Extn, Bangalore</p>
                  </div>
                </motion.div>
                
                <motion.div 
                  className="flex items-start"
                  variants={bgVariants}
                >
                  <div className="bg-teal-700/50 p-3 rounded-full mr-4">
                    <FiPhone className="text-xl" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Contact</h3>
                    <p className="text-cyan-100">+91 8333010178</p>
                    <p className="text-cyan-100">+91 9515190189</p>
                    <p className="text-cyan-100">24/7 Monitoring Support</p>
                  </div>
                </motion.div>
                
                <motion.div 
                  className="flex items-start"
                  variants={bgVariants}
                >
                  <div className="bg-teal-700/50 p-3 rounded-full mr-4">
                    <FiMail className="text-xl" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Email</h3>
                    <p className="text-cyan-100">merelygk2000s@gmail.com</p>
                    <p className="text-cyan-100">support@gkbeyondrenewables.com</p>
                  </div>
                </motion.div>
                
                <motion.div 
                  className="mt-8"
                  variants={bgVariants}
                >
                  <h3 className="font-semibold text-xl mb-3">Our Environmental Impact</h3>
                  <div className="flex items-center">
                    <div className="text-4xl font-bold mr-2">24,58</div>
                    <div className="text-cyan-200">tons of CO₂ prevented</div>
                  </div>
                  <p className="text-cyan-100 mt-2">Equivalent to planting 20,00 trees annually</p>
                </motion.div>
              </motion.div>
              
              {/* Map Section */}
              <motion.div 
                className="mt-8 bg-white/10 rounded-xl overflow-hidden"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
              >
                <div className="h-48 bg-gray-300 relative flex items-center justify-center">
                  <div className="absolute inset-0 bg-gradient-to-b from-teal-900/30 to-cyan-900/30"></div>
                  <div className="relative z-10 text-center">
                    <FiMap className="text-4xl mx-auto text-white" />
                    <p className="font-semibold text-white mt-2">Our Global Headquarters</p>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-cyan-100 text-sm">36/1, 1st Floor, 8th Main, Near Post Office,RMV Sadashivanagar Extn, Bangalore</p>
                  <button className="mt-2 text-teal-300 hover:text-white transition flex items-center">
                    View on Map <span className="ml-2 text-lg">→</span>
                  </button>
                </div>
              </motion.div>
            </motion.div>
            
            {/* Right - Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="p-8"
            >
              <motion.h3 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-2xl font-bold text-gray-800 mb-2"
              >
                Start Your Renewable Journey
              </motion.h3>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="text-gray-600 mb-8"
              >
                Our energy specialists will provide a customized solution within 24 hours
              </motion.p>
              
              <form onSubmit={handleSubmit}>
                <div className="space-y-6">
                  {/* Name */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                  >
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition"
                      placeholder="Full Name"
                    />
                  </motion.div>
                  
                  {/* Contact Info */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.75 }}
                    >
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition"
                        placeholder=" Your Email"
                      />
                    </motion.div>
                    
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.8 }}
                    >
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition"
                        placeholder="(+91) 9876543210"
                      />
                    </motion.div>
                  </div>
                  
                  {/* Project Type */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.85 }}
                  >
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      Service Type
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {projectTypes.map((project, index) => (
                        <motion.div
                          key={project.id}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.9 + (index * 0.05) }}
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.97 }}
                        >
                          <input
                            type="radio"
                            id={project.id}
                            name="projectType"
                            value={project.id}
                            checked={formData.projectType === project.id}
                            onChange={handleChange}
                            className="hidden peer"
                            required
                          />
                          <label 
                            htmlFor={project.id} 
                            className={`block p-4 border rounded-xl cursor-pointer transition-all ${
                              formData.projectType === project.id 
                                ? `bg-gradient-to-br ${project.color} text-white shadow-md` 
                                : 'border-gray-300 hover:border-teal-300 bg-white'
                            }`}
                          >
                            <div className="flex items-center">
                              <div className={`p-2 rounded-lg ${
                                formData.projectType === project.id 
                                  ? 'bg-white/20' 
                                  : 'bg-teal-50'
                              }`}>
                                {project.icon}
                              </div>
                              <div className="ml-3">
                                <div className={`font-medium ${
                                  formData.projectType === project.id 
                                    ? 'text-white' 
                                    : 'text-gray-800'
                                }`}>
                                  {project.name}
                                </div>
                              </div>
                            </div>
                          </label>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                  
                  {/* System Size */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.0 }}
                  >
                    <label htmlFor="systemSize" className="block text-sm font-medium text-gray-700 mb-3">
                      System Size
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      {systemSizes.map((size, index) => (
                        <motion.div
                          key={size.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 1.1 + (index * 0.1) }}
                        >
                          <input
                            type="radio"
                            id={size.id}
                            name="systemSize"
                            value={size.id}
                            checked={formData.systemSize === size.id}
                            onChange={handleChange}
                            className="hidden peer"
                          />
                          <label 
                            htmlFor={size.id} 
                            className={`block p-4 border rounded-xl cursor-pointer transition-all ${
                              formData.systemSize === size.id 
                                ? 'bg-gradient-to-br from-teal-500 to-cyan-500 text-white shadow-md' 
                                : 'border-gray-300 hover:border-teal-300 bg-white'
                            }`}
                          >
                            <div className="font-medium">
                              {size.name}
                            </div>
                            <div className={`text-xs mt-1 ${
                              formData.systemSize === size.id 
                                ? 'text-teal-100' 
                                : 'text-gray-500'
                            }`}>
                              {size.description}
                            </div>
                          </label>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                  
                  {/* Message */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.2 }}
                  >
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                      Project Details
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows="4"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition"
                      placeholder="Describe your energy goals, timeline, and any specific requirements..."
                    ></textarea>
                  </motion.div>
                  
                  {/* Submit Button */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.3 }}
                  >
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      disabled={isSubmitting}
                      className={`w-full py-4 px-6 rounded-xl text-white font-semibold shadow-lg transition-all ${
                        isSubmitting 
                          ? 'bg-teal-400 cursor-not-allowed' 
                          : 'bg-gradient-to-r from-teal-600 to-cyan-600 hover:shadow-xl'
                      }`}
                    >
                      {isSubmitting ? (
                        <span className="flex items-center justify-center">
                          <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          Calculating Energy Impact...
                        </span>
                      ) : (
                        <span className="flex items-center justify-center">
                          <FiCheck className="mr-2" />
                          Request Clean Energy Consultation
                        </span>
                      )}
                    </motion.button>
                  </motion.div>
                </div>
              </form>
              
              {/* Success Message */}
              <AnimatePresence>
                {submitSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="mt-6 p-4 bg-teal-50 border border-teal-200 rounded-xl flex items-start"
                  >
                    <div className="bg-teal-500 p-2 rounded-lg mr-4">
                      <FiCheck className="text-white text-xl" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-teal-800">Submission Received!</p>
                      <p className="text-teal-600 text-sm mt-1">
                        Our renewable energy team will contact you within 24 hours
                      </p>
                      
                      <div className="mt-3 bg-teal-100 border border-teal-200 rounded-lg p-3 flex items-center">
                        <div className="mr-3">
                          <div className="w-10 h-10 rounded-full bg-teal-500 flex items-center justify-center">
                            <span className="text-white font-bold">♻️</span>
                          </div>
                        </div>
                        <div>
                          <p className="text-teal-800 font-medium">
                            +{co2Saved.toFixed(1)} tons CO₂ saved annually
                          </p>
                          <p className="text-teal-600 text-xs">
                            Equivalent to planting {Math.round(co2Saved * 167)} trees
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ContactForm;