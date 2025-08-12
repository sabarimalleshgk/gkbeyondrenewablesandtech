import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { 
  FaChevronDown, FaChevronUp, FaSolarPanel, FaWind, FaMapMarkerAlt, 
  FaBuilding, FaServer, FaEye, FaHandshake, FaUserTie, FaChartLine,
  FaLeaf, FaSun, FaWater, FaSeedling
} from 'react-icons/fa';

const AboutUs = () => {
  const [showWhy, setShowWhy] = useState(false);
  const navigate = useNavigate();
  
  return (
    <div className="relative overflow-hidden">
      {/* Compact Hero Section */}
      <div className="relative h-[25vh] flex items-center justify-center">
      
        
        {/* Background image */}
        <div 
          className="absolute inset-0 bg-cover bg-center z-0" 
          style={{ backgroundImage: "url('founder.jpg')" }}
        ></div>
        
        {/* Floating particles */}
        <div className="absolute inset-0 z-0">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full bg-green-400/20"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                width: `${Math.random() * 20 + 10}px`,
                height: `${Math.random() * 20 + 10}px`,
              }}
              animate={{
                y: [0, -20, 0],
                x: [0, Math.random() > 0.5 ? -15 : 15, 0],
              }}
              transition={{
                duration: Math.random() * 3 + 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>
        
        {/* Hero content */}
        <motion.div 
          className="relative z-10 text-center px-4 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1 
            className="text-3xl md:text-5xl font-bold text-white mb-4"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            About <span className="text-green-300 bg-gradient-to-r from-green-300 to-emerald-300 bg-clip-text text-transparent">GK Beyond Renewables</span>
          </motion.h1>
          <motion.p 
            className="text-lg md:text-xl text-green-100 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            Pioneering India's renewable energy transformation
          </motion.p>
        </motion.div>
      </div>

      {/* Introduction Section */}
     <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white bg-[url('.jpg')] bg-cover bg-center">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <motion.div 
              className="lg:w-1/2"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="relative group">
                <div className="absolute -top-6 -left-6 w-48 h-48 bg-gradient-to-r from-green-200 to-emerald-200 rounded-full mix-blend-multiply filter blur-xl opacity-70"></div>
                <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-gradient-to-r from-teal-200 to-cyan-200 rounded-full mix-blend-multiply filter blur-xl opacity-70"></div>
                <div className="relative rounded-xl overflow-hidden shadow-xl group-hover:shadow-2xl transition-all duration-500">
                  <div className="relative pb-[75%] overflow-hidden">
                    <img 
                      src="https://images.unsplash.com/photo-1613665813446-82a78c468a1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                      alt="GK Beyond Renewables Office" 
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                    <div className="flex items-center text-white">
                      <FaMapMarkerAlt className="text-green-300 mr-2" />
                      <span>Koramangala, Bangalore - The Heart of India's Tech & Sustainability Innovation</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              className="lg:w-1/2"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <motion.h2 
                className="text-3xl md:text-4xl font-bold text-gray-900 mb-6"
                whileHover={{ x: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                Welcome to <span className="text-green-600">GK Beyond Renewables</span>
              </motion.h2>
              
              <div className="space-y-4 text-gray-700 text-lg">
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="hover:bg-gradient-to-r hover:from-green-100 hover:to-amber-500 hover:p-4 hover:-mx-4 hover:rounded-xl transition-all duration-300"
                >
                  Founded in the vibrant tech hub of Koramangala, Bangalore, GK Beyond Renewables is at the forefront of India's renewable energy revolution. We're not just an energy company - we're climate solution architects building a sustainable future.
                </motion.p>
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="hover:bg-gradient-to-r hover:from-green-100 hover:to-amber-500 hover:p-4 hover:-mx-4 hover:rounded-xl transition-all duration-300"
                >
                  Our journey began with a simple question: How can we accelerate India's transition to clean energy while creating economic opportunity? Today, we answer that question through innovative solar, wind, and hybrid energy solutions deployed across the subcontinent.
                </motion.p>
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="hover:bg-gradient-to-r hover:from-green-100 hover:to-amber-500 hover:p-4 hover:-mx-4 hover:rounded-xl transition-all duration-300"
                >
                  With India's ambitious goal of 500 GW renewable capacity by 2030, we're building the infrastructure and expertise to make this vision a reality. Our projects span from urban rooftop installations to rural microgrids, bringing reliable clean energy to communities and industries alike.
                </motion.p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section - Updated Background */}
      <section className="py-16 relative overflow-hidden">
       
        <div className="absolute inset-0 bg-[url('contact1.jpg')] bg-cover bg-center"></div> {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          {[...Array(8)].map((_, i) => (
            <div 
              key={i}
              className="absolute rounded-full bg-emerald-300/30"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                width: `${Math.random() * 300 + 100}px`,
                height: `${Math.random() * 300 + 100}px`,
              }}
            />
          ))}
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.h2 
              className="text-3xl md:text-4xl font-bold text-amber inline-block left-50"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              Why <span className="text-emerald-600 bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent">Choose Us</span>
            </motion.h2>
            <p className="mt-4 text-xl text-amber  max-w-3xl mx-auto text-left">
              Discover what makes us a leader in India's renewable energy transformation
            </p>
            
            <motion.button
              className="mt-8 inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-full shadow-lg text-white bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transition-all hover:shadow-xl hover:-translate-y-1"
              onClick={() => setShowWhy(!showWhy)}
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 10px 25px -5px rgba(16, 185, 129, 0.4)"
              }}
              whileTap={{ scale: 0.98 }}
            >
              {showWhy ? 'Hide Details' : 'Show Why We Stand Out'}
              {showWhy ? (
                <FaChevronUp className="ml-3" />
              ) : (
                <FaChevronDown className="ml-3" />
              )}
            </motion.button>
          </motion.div>
          
          {showWhy && (
            <motion.div 
              className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              transition={{ duration: 0.5 }}
            >
              <motion.div 
                className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 group border-2 border-transparent hover:border-amber-700 "
                whileHover={{ y: -5 }}
              >
                <div className="flex items-center mb-6">
                  <div className="bg-gradient-to-r from-emerald-500 to-amber-500 p-3 rounded-lg mr-4">
                    <FaServer className="text-2xl text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">Advanced Plant Management</h3>
                </div>
                <p className="text-gray-700 mb-6">
                  Our cutting-edge remote monitoring and maintenance solutions ensure optimal performance of large-scale renewable plants across India.
                </p>
                
                <div className="space-y-6 ">
                  {[
                    {
                      icon: <FaServer className="text-green-500 text-xl" />,
                      title: "Smart Monitoring",
                      description: "24/7 remote monitoring of plant performance with AI-driven analytics to predict and prevent issues before they occur."
                    },
                    {
                      icon: <FaEye className="text-emerald-500 text-xl" />,
                      title: "Predictive Maintenance",
                      description: "IoT-enabled systems reduce downtime by 40% through real-time equipment health monitoring and predictive alerts."
                    },
                    {
                      icon: <FaBuilding className="text-emerald-500 text-xl" />,
                      title: "Operations & Maintenance",
                      description: "Comprehensive O&M services ensuring maximum uptime for utility-scale solar and wind farms."
                    }
                  ].map((item, index) => (
                    <motion.div 
                      key={index}
                      className="flex items-start p-4 rounded-lg hover:bg-gradient-to-r hover:from-emerald-50 hover:to-green-50 transition-all duration-300 group-hover/item:bg-emerald-50"
                      whileHover={{ x: 5 }}
                    >
                      <div className="flex-shrink-0 mt-1 mr-4 text-emerald-500">
                        {item.icon}
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold text-gray-900">{item.title}</h4>
                        <p className="text-gray-700">{item.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
              
              <motion.div 
                className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 group border-2 border-transparent hover:border-amber-900"
                whileHover={{ y: -5 }}
              >
                <div className="flex items-center mb-6">
                  <div className="bg-gradient-to-r from-green-500 to-amber-600 p-3 rounded-lg mr-4">
                    <FaChartLine className="text-2xl text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">India-Focused Expertise</h3>
                </div>
                <p className="text-gray-700 mb-6">
                  Our solutions are built for India by Indians who understand our nation's energy challenges and opportunities.
                </p>
                
                <div className="space-y-6">
                  {[
                    {
                      number: "01",
                      title: "Utility-Scale Solutions",
                      description: "We've deployed over 500MW of large-scale renewable projects with 99.5% operational efficiency."
                    },
                    {
                      number: "02",
                      title: "Grid Integration",
                      description: "Advanced solutions for seamless integration of renewable energy into India's power grid."
                    },
                    {
                      number: "03",
                      title: "Performance Optimization",
                      description: "Proprietary algorithms improve plant output by 8-12% through intelligent optimization."
                    }
                  ].map((item, index) => (
                    <motion.div 
                      key={index}
                      className="flex items-start p-4 rounded-lg hover:bg-gradient-to-r hover:from-green-50 hover:to-emerald-50 transition-all duration-300"
                      whileHover={{ x: 5 }}
                    >
                      <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold w-8 h-8 flex items-center justify-center rounded-lg mr-4">
                        {item.number}
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold text-gray-900">{item.title}</h4>
                        <p className="text-gray-700">{item.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          )}
        </div>
      </section>

      {/* Partnership Opportunities - Enhanced with Nature-Inspired Buttons */}
      <section className="py-16 bg-[conic-gradient(at_bottom,_var(--tw-gradient-stops))] from-[#655d8a] via-[#7897ab] to-[#d885a3] relative overflow-hidden">
         <div className="absolute inset-0 bg-[url('joinhands.jpg')] bg-cover bg-center"></div>

        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          {[...Array(6)].map((_, i) => (
            <div 
              key={i}
              className="absolute rounded-full bg-emerald-300/30"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                width: `${Math.random() * 300 + 100}px`,
                height: `${Math.random() * 300 + 100}px`,
              }}
            />
          ))}
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <motion.h2 
              className="text-3xl md:text-4xl font-bold text-white mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              Partnership <span className="bg-gradient-to-r from-emerald-600 to-green-700 bg-clip-text text-transparent">Opportunities</span>
            </motion.h2>
            <p className="text-xl text-white max-w-3xl mx-auto">
              Join hands with us to accelerate India's renewable energy transition
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <FaLeaf className="text-3xl text-white" />,
                bg: "bg-gradient-to-br from-green-600 to-emerald-700",
                hoverBg: "hover:from-green-700 hover:to-emerald-800",
                title: "For Investors",
                description: "Invest in high-growth renewable energy projects with attractive returns and measurable climate impact.",
                buttonText: "Invest in Green Future",
                animation: "leaf"
              },
              {
                icon: <FaSun className="text-3xl text-white" />,
                bg: "bg-gradient-to-br from-amber-400 to-amber-600",
                hoverBg: "hover:from-amber-500 hover:to-amber-700",
                title: "For Businesses",
                description: "Reduce your carbon footprint and energy costs with customized renewable energy solutions.",
                buttonText: "Go Solar Today",
                animation: "solar"
              },
              {
                icon: <FaWater className="text-3xl text-white" />,
                bg: "bg-gradient-to-br from-teal-500 to-cyan-600",
                hoverBg: "hover:from-teal-600 hover:to-cyan-700",
                title: "For Developers",
                description: "Leverage our expertise and technology to develop and operate high-performance renewable projects.",
                buttonText: "Collaborate With Us",
                animation: "water"
              }
            ].map((item, index) => (
              <motion.div
              onClick={() => navigate('/contact')}
                key={index}
                className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 group border-2 border-transparent hover:border-emerald-300"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ 
                  y: -10,
                  boxShadow: "0 10px 25px -5px rgba(16, 185, 129, 0.3)"
                }}
              >
                <motion.div 
                  className={`${item.bg} p-4 rounded-full w-16 h-16 flex items-center justify-center mb-6 mx-auto`}
                  whileHover={{ 
                    rotate: item.animation === "leaf" ? [0, -15, 15, -15, 0] : 
                           item.animation === "solar" ? [0, 360] : 
                           [0, 5, -5, 5, 0],
                    transition: { 
                      duration: item.animation === "solar" ? 4 : 1,
                      repeat: item.animation === "solar" ? Infinity : 0
                    }
                  }}
                >
                  {item.icon}
                </motion.div>
                <h3 className="text-xl font-bold text-center text-gray-900 mb-4 group-hover:text-emerald-700 transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-700 text-center mb-6">
                  {item.description}
                </p>
                <div className="text-center">
                  <motion.button
                    className={`px-6 py-3 ${item.bg} text-white font-medium rounded-full hover:shadow-lg transition-all ${item.hoverBg} shadow-md relative overflow-hidden group`}
                    whileHover={{ 
                      scale: 1.05,
                      boxShadow: item.animation === "leaf" ? "0 8px 15px -5px rgba(5, 150, 105, 0.4)" :
                                 item.animation === "solar" ? "0 8px 15px -5px rgba(245, 158, 11, 0.4)" :
                                 "0 8px 15px -5px rgba(16, 185, 129, 0.4)"
                    }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span className="relative z-10 flex items-center justify-center">
                      {item.buttonText}
                      <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </span>
                    {item.animation === "leaf" && (
                      <motion.div 
                        className="absolute inset-0 bg-gradient-to-br from-green-700 to-emerald-800 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        initial={{ opacity: 0 }}
                        whileHover={{ opacity: 1 }}
                      />
                    )}
                    {item.animation === "solar" && (
                      <motion.div 
                        className="absolute inset-0 bg-gradient-to-br from-amber-500 to-amber-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        initial={{ opacity: 0 }}
                        whileHover={{ opacity: 1 }}
                      />
                    )}
                    {item.animation === "water" && (
                      <motion.div 
                        className="absolute inset-0 bg-gradient-to-br from-teal-600 to-cyan-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        initial={{ opacity: 0 }}
                        whileHover={{ opacity: 1 }}
                      />
                    )}
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA - Completely Redesigned with Nature Animations */}
      <section className="py-16 bg-gradient-to-r from-green-800 to-emerald-900 relative overflow-hidden">
        {/* Animated nature elements */}
        <div className="absolute inset-0 overflow-hidden opacity-20">
          {/* Floating leaves */}
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={`leaf-${i}`}
              className="absolute text-green-300"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                fontSize: `${Math.random() * 20 + 10}px`,
              }}
              animate={{
                y: [0, -20, 0, -10, 0],
                x: [0, Math.random() > 0.5 ? -15 : 15, 0],
                rotate: [0, Math.random() > 0.5 ? -10 : 10, 0],
              }}
              transition={{
                duration: Math.random() * 8 + 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <FaLeaf />
            </motion.div>
          ))}
          
          {/* Sun rays */}
          <motion.div
            className="absolute top-1/4 right-1/4 text-amber-200 text-4xl"
            animate={{
              rotate: 360,
            }}
            transition={{
              duration: 30,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <FaSun />
          </motion.div>
          
          {/* Water droplets */}
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={`water-${i}`}
              className="absolute text-teal-200"
              style={{
                bottom: `${Math.random() * 30}%`,
                left: `${Math.random() * 100}%`,
                fontSize: `${Math.random() * 16 + 8}px`,
              }}
              animate={{
                y: [0, -15, 0],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: Math.random() * 3 + 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <FaWater />
            </motion.div>
          ))}
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-white mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Powering India's Clean Energy Future
          </motion.h2>
          <motion.p
            className="text-xl text-emerald-100 max-w-3xl mx-auto mb-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            Join our mission to transform India's energy landscape with sustainable solutions
          </motion.p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <motion.button
               onClick={() => navigate('/contact')}
              className="px-8 py-4 bg-gradient-to-br from-green-500 to-emerald-600 text-white font-bold rounded-full shadow-xl hover:shadow-2xl transition-all flex items-center justify-center relative overflow-hidden group"
              whileHover={{ 
                scale: 1.05,
                background: "linear-gradient(to bottom right, #10b981, #059669)"
              }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
            >
              <span className="relative z-10 flex items-center">
                <FaSeedling className="mr-3 text-lg" />
                Partner for Sustainability
              </span>
              <motion.span 
                className="absolute inset-0 bg-gradient-to-br from-green-600 to-emerald-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
              />
              {/* Animated leaves */}
              <motion.span 
                className="absolute -left-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                animate={{
                  x: [0, 120],
                  y: [0, -10, 0],
                  rotate: [0, 360],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: 0.3
                }}
              >
                <FaLeaf />
              </motion.span>
              <motion.span 
                className="absolute -left-8 text-white opacity-0 group-hover:opacity-70 transition-opacity duration-500"
                animate={{
                  x: [0, 120],
                  y: [0, 5, 0],
                  rotate: [0, -360],
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  delay: 0.5
                }}
              >
                <FaLeaf />
              </motion.span>
            </motion.button>
            
            <motion.button
             onClick={() => navigate('/contact')}
              className="px-8 py-4 bg-gradient-to-br from-amber-400 to-amber-600 text-white font-bold rounded-full shadow-xl hover:shadow-2xl transition-all flex items-center justify-center relative overflow-hidden group"
              whileHover={{ 
                scale: 1.05,
                background: "linear-gradient(to bottom right, #f59e0b, #d97706)"
              }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
            >
              <span className="relative z-10 flex items-center">
                <FaSun className="mr-3 text-lg" />
                Join Our Green Team
              </span>
              <motion.span 
                className="absolute inset-0 bg-gradient-to-br from-amber-500 to-amber-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
              />
              {/* Animated sun rays */}
              <motion.span 
                className="absolute -right-4 text-amber-200 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                animate={{
                  rotate: 360,
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "linear"
                }}
              >
                <FaSun className="text-xs" />
              </motion.span>
            </motion.button>
          </div>
        </div>
      </section>

      {/* Global Styles */}
      <style jsx>{`
        @keyframes wave {
          0% { transform: rotate(180deg) translateX(0); }
          100% { transform: rotate(180deg) translateX(-50%); }
        }
      `}</style>
    </div>
  );
};

export default AboutUs;