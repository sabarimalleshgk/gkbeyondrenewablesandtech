import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaWind, FaBolt, FaCog, FaChartLine, FaTachometerAlt, FaLeaf, FaBatteryFull } from 'react-icons/fa';

const WindProductShowcase = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  
  // Indian wind energy product data
  const windProducts = [
    // Wind Turbines
    {
      id: 1,
      name: "Bharat Vayu Onshore Turbine",
      category: "turbines",
      description: "3.3MW turbine optimized for India's moderate wind speeds with dust-resistant components and monsoon protection.",
      specifications: [
        "Capacity: 3.3MW",
        "Rotor Diameter: 140m",
        "Cut-in Speed: 2.5 m/s",
        "Operational Life: 22 years"
      ],
      benefits: "Designed for high availability in India's variable wind conditions",
      features: ["Monsoon-proof coating", "Dust filtration system", "Low maintenance"],
      image: "https://images.unsplash.com/photo-1624398707428-8b6b0a0f3b1c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&h=675&q=80",
      demand: "Very High (Gujarat & Tamil Nadu)"
    },
    {
      id: 2,
      name: "Sagar Shakti Offshore Turbine",
      category: "turbines",
      description: "8MW turbine for India's coastal regions with cyclone-resistant design and salt-spray protection.",
      specifications: [
        "Capacity: 8MW",
        "Rotor Diameter: 180m",
        "Max Wind Speed: 60 m/s",
        "Corrosion Protection: Class C5"
      ],
      benefits: "Withstands cyclonic conditions along Indian coastline",
      features: ["Cyclone mode operation", "Marine-grade materials", "Integrated dehumidifier"],
      image: "https://images.unsplash.com/photo-1624398707428-8b6b0a0f3b1c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&h=675&q=80",
      demand: "High Growth (Gujarat & Tamil Nadu coasts)"
    },
    {
      id: 3,
      name: "Gram Urja Small Wind System",
      category: "turbines",
      description: "25kW turbine for rural applications with battery storage integration and simple maintenance.",
      specifications: [
        "Capacity: 25kW",
        "Height: 18m",
        "Startup Wind: 2 m/s",
        "Battery: 100kWh integration"
      ],
      benefits: "Ideal for decentralized power in villages and farms",
      features: ["Hybrid solar-wind ready", "Low maintenance", "Local manufacturing"],
      image: "https://images.unsplash.com/photo-1624398707428-8b6b0a0f3b1c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&h=675&q=80",
      demand: "Emerging (Rural India)"
    },
    
    // Turbine Components
    {
      id: 4,
      name: "Vayu Blade Pro",
      category: "components",
      description: "Fiberglass blades with dust-resistant coating for Indian conditions.",
      specifications: [
        "Length: 68m",
        "Material: Reinforced fiberglass",
        "Dust Protection: Nano-coating",
        "Lifetime: 20 years"
      ],
      benefits: "Maintains efficiency in dusty environments",
      features: ["Monsoon drainage", "Easy replacement", "Made in India"],
      image: "https://images.unsplash.com/photo-1624398707428-8b6b0a0f3b1c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&h=675&q=80",
      demand: "High (Component replacement market)"
    },
    {
      id: 5,
      name: "Gearless Drive Generator",
      category: "components",
      description: "Permanent magnet generator eliminating gearbox for reduced maintenance.",
      specifications: [
        "Efficiency: 96%",
        "Power: 3-8MW",
        "Cooling: Air-cooled",
        "Weight: 45 tons"
      ],
      benefits: "Reduces O&M costs by 40% in remote locations",
      features: ["Low maintenance", "High temperature tolerance", "Made in India"],
      image: "https://images.unsplash.com/photo-1624398707428-8b6b0a0f3b1c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&h=675&q=80",
      demand: "Extreme (New installations)"
    },
    {
      id: 6,
      name: "Modular Steel Towers",
      category: "components",
      description: "Transport-optimized towers for India's infrastructure challenges.",
      specifications: [
        "Height: 120-140m",
        "Transport: Road-friendly modules",
        "Installation: Quick assembly",
        "Corrosion: ISO 12944 C4"
      ],
      benefits: "Solves transportation challenges in rural India",
      features: ["Village road compatible", "Quick installation", "Made in India"],
      image: "https://images.unsplash.com/photo-1624398707428-8b6b0a0f3b1c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&h=675&q=80",
      demand: "High (New wind farm construction)"
    },
    
    // Control Systems
    {
      id: 7,
      name: "GridBharat Controller",
      category: "control",
      description: "AI-powered control system for India's grid stability challenges.",
      specifications: [
        "Grid Compliance: Indian grid codes",
        "Voltage: 11kV-33kV",
        "Features: Low-voltage ride through",
        "Cybersecurity: CERT-In compliant"
      ],
      benefits: "Ensures compliance with Indian grid regulations",
      features: ["Frequency stabilization", "Remote monitoring", "Made for India"],
      image: "https://images.unsplash.com/photo-1624398707428-8b6b0a0f3b1c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&h=675&q=80",
      demand: "Growing (Wind farm upgrades)"
    },
    {
      id: 8,
      name: "Monsoon Alert System",
      category: "control",
      description: "Weather predictive system for India's monsoon season operations.",
      specifications: [
        "Accuracy: 95%",
        "Alert Lead Time: 72 hours",
        "Integration: SCADA compatible",
        "Data Sources: IMD + private"
      ],
      benefits: "Protects turbines during extreme weather events",
      features: ["Monsoon shutdown protocol", "Damage prevention", "India-specific"],
      image: "https://images.unsplash.com/photo-1624398707428-8b6b0a0f3b1c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&h=675&q=80",
      demand: "High (Operational wind farms)"
    },
    {
      id: 9,
      name: "Kisan Remote Monitor",
      category: "control",
      description: "Low-cost monitoring for distributed wind installations in rural India.",
      specifications: [
        "Connectivity: 2G/4G/Satellite",
        "Cost: <₹15,000 per unit",
        "Languages: 8 Indian languages",
        "Power: Solar powered"
      ],
      benefits: "Enables remote management of distributed turbines",
      features: ["SMS alerts", "Local language support", "Low-cost"],
      image: "https://images.unsplash.com/photo-1624398707428-8b6b0a0f3b1c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&h=675&q=80",
      demand: "Emerging (Rural applications)"
    },
    
    // Infrastructure
    {
      id: 10,
      name: "Transmission Boost System",
      category: "infrastructure",
      description: "Grid integration solution for India's transmission bottlenecks.",
      specifications: [
        "Capacity: 250MW+",
        "Technology: STATCOM + storage",
        "Compliance: CEA regulations",
        "Deployment: 6 months"
      ],
      benefits: "Overcomes grid connectivity challenges",
      features: ["Reactive power support", "Voltage stabilization", "Made for India"],
      image: "https://images.unsplash.com/photo-1624398707428-8b6b0a0f3b1c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&h=675&q=80",
      demand: "Critical (New wind zones)"
    },
    {
      id: 11,
      name: "Hybrid Farm Controller",
      category: "infrastructure",
      description: "Integrated management for wind-solar-storage hybrid plants.",
      specifications: [
        "Renewables: Wind + Solar + Storage",
        "Capacity: 50-500MW",
        "Optimization: AI-driven",
        "Features: Forecasting integration"
      ],
      benefits: "Maximizes utilization of transmission infrastructure",
      features: ["Single-window control", "RE forecasting", "India-specific"],
      image: "https://images.unsplash.com/photo-1624398707428-8b6b0a0f3b1c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&h=675&q=80",
      demand: "High (New installations)"
    },
    {
      id: 12,
      name: "Drone Inspection System",
      category: "infrastructure",
      description: "AI-powered drone solution for turbine inspection in India.",
      specifications: [
        "Range: 10km",
        "Battery: 45 minutes",
        "Sensors: HD + thermal",
        "AI Analysis: Blade defect detection"
      ],
      benefits: "Reduces inspection costs by 60%",
      features: ["Made in India", "Automated reporting", "Monsoon-resistant"],
      image: "https://images.unsplash.com/photo-1624398707428-8b6b0a0f3b1c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&h=675&q=80",
      demand: "Growing (O&M market)"
    }
  ];

  const filteredProducts = activeCategory === 'all' 
    ? windProducts 
    : windProducts.filter(product => product.category === activeCategory);

  const categoryIcons = {
    turbines: <FaWind className="text-blue-400" />,
    components: <FaCog className="text-gray-600" />,
    control: <FaTachometerAlt className="text-purple-500" />,
    infrastructure: <FaChartLine className="text-green-500" />
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-slate-300 to-slate-500 py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Wind energy background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Gradient circles */}
        <motion.div 
          className="absolute top-20 left-1/4 w-80 h-80 bg-blue-100 rounded-full mix-blend-multiply filter blur-[100px] opacity-20"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
          className="absolute top-1/3 right-1/4 w-72 h-72 bg-teal-100 rounded-full mix-blend-multiply filter blur-[100px] opacity-20"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
        <motion.div 
          className="absolute bottom-20 left-1/2 w-64 h-64 bg-indigo-100 rounded-full mix-blend-multiply filter blur-[100px] opacity-20"
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 4 }}
        />
        
        {/* Animated wind lines */}
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-0.5 bg-blue-300 rounded-full"
            style={{
              top: `${10 + Math.random() * 80}%`,
              left: `${Math.random() * 100}%`,
              width: `${30 + Math.random() * 70}%`,
              opacity: 0.2 + Math.random() * 0.3
            }}
            animate={{
              x: [1000, -1000],
              opacity: [0.2, 0.5, 0.2]
            }}
            transition={{
              duration: 15 + Math.random() * 10,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "linear"
            }}
          />
        ))}
        
        {/* Floating clouds */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute bg-white/30 rounded-full filter blur-[20px]"
            style={{
              width: `${100 + Math.random() * 200}px`,
              height: `${40 + Math.random() * 60}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              x: [0, 500, 0],
              y: [0, 20, 0],
            }}
            transition={{
              duration: 30 + Math.random() * 20,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
            India's <span className="text-blue-500">Wind Energy</span> Revolution
          </h2>
          <p className="mt-4 max-w-3xl mx-auto text-xl text-gray-600">
            Powering India's journey to 140 GW wind capacity by 2030
          </p>
          
          <div className="mt-6 flex justify-center">
            <div className="relative">
              <motion.div 
                className="absolute -inset-4 bg-blue-400 rounded-full opacity-20 blur-xl"
                animate={{ 
                  scale: [1, 1.1, 1],
                }}
                transition={{ 
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </div>
          </div>
        </motion.div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`px-4 py-2 rounded-full font-medium flex items-center gap-2 ${
              activeCategory === 'all' 
                ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg' 
                : 'bg-white text-gray-700 shadow-md hover:shadow-lg'
            }`}
            onClick={() => setActiveCategory('all')}
          >
            <FaWind className="text-blue-400" />
            All Products
          </motion.button>
          
          {Object.entries(categoryIcons).map(([category, icon]) => (
            <motion.button
              key={category}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-4 py-2 rounded-full font-medium flex items-center gap-2 ${
                activeCategory === category 
                  ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg' 
                  : 'bg-white text-gray-700 shadow-md hover:shadow-lg'
              }`}
              onClick={() => setActiveCategory(category)}
            >
              {icon}
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </motion.button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ 
                y: -10, 
                boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
                borderColor: '#60a5fa'
              }}
              className="bg-white/90 backdrop-blur-sm rounded-xl shadow-lg overflow-hidden border border-gray-100"
            >
              {/* Image container with optimized image */}
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent z-10"></div>
                <div className="absolute bottom-4 left-4 z-20">
                  <h3 className="text-xl font-bold text-white">{product.name}</h3>
                  <div className="flex gap-2 mt-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      product.demand.includes('High') 
                        ? 'bg-amber-500 text-white' 
                        : product.demand.includes('Extreme') 
                          ? 'bg-red-500 text-white' 
                          : product.demand.includes('Emerging') 
                            ? 'bg-green-500 text-white' 
                            : 'bg-blue-500 text-white'
                    }`}>
                      {product.demand.split(' ')[0]}
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <p className="text-gray-600 mb-4">{product.description}</p>
                
                <div className="mb-4">
                  <h4 className="font-medium text-gray-900 mb-2 flex items-center">
                    <FaBolt className="mr-2 text-blue-500" />
                    Key Specifications:
                  </h4>
                  <ul className="space-y-1 text-sm text-gray-600">
                    {product.specifications.map((spec, i) => (
                      <li key={i} className="flex items-start">
                        <span className="text-blue-500 mr-2">•</span>
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2 flex items-center">
                      <FaLeaf className="mr-2 text-green-500" />
                      Benefits:
                    </h4>
                    <p className="text-sm text-gray-600">{product.benefits}</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2 flex items-center">
                      <FaBatteryFull className="mr-2 text-cyan-500" />
                      Key Features:
                    </h4>
                    <ul className="space-y-1 text-sm text-gray-600">
                      {product.features.map((feature, i) => (
                        <li key={i} className="flex items-start">
                          <span className="text-blue-500 mr-2">✓</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                
                <div className="mt-4 flex justify-between items-center">
                  <div className="text-sm font-medium text-gray-700">
                    {product.demand}
                  </div>
                  <div className="flex gap-2">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-4 py-2 bg-white border border-blue-500 text-blue-500 rounded-lg font-medium hover:bg-blue-50"
                    >
                      Details
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg font-medium hover:from-blue-600 hover:to-cyan-600 shadow-md"
                    >
                      Request Info
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Industry Statistics */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-16 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl shadow-xl overflow-hidden"
        >
          <div className="px-6 py-8 sm:px-8 sm:py-10">
            <div className="text-center text-white">
              <h3 className="text-2xl font-extrabold sm:text-3xl mb-4">
                India's Wind Energy Growth
              </h3>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                <motion.div 
                  className="bg-white/10 p-4 rounded-xl backdrop-blur-sm border border-blue-400/30"
                  whileHover={{ scale: 1.05 }}
                >
                  <p className="text-3xl font-bold">45.9 GW</p>
                  <p className="text-sm mt-1">Installed Capacity (2025)</p>
                </motion.div>
                <motion.div 
                  className="bg-white/10 p-4 rounded-xl backdrop-blur-sm border border-blue-400/30"
                  whileHover={{ scale: 1.05 }}
                >
                  <p className="text-3xl font-bold">3.2 GW</p>
                  <p className="text-sm mt-1">Annual Additions (2024)</p>
                </motion.div>
                <motion.div 
                  className="bg-white/10 p-4 rounded-xl backdrop-blur-sm border border-blue-400/30"
                  whileHover={{ scale: 1.05 }}
                >
                  <p className="text-3xl font-bold">₹3.5L Cr</p>
                  <p className="text-sm mt-1">Investment by 2030</p>
                </motion.div>
                <motion.div 
                  className="bg-white/10 p-4 rounded-xl backdrop-blur-sm border border-blue-400/30"
                  whileHover={{ scale: 1.05 }}
                >
                  <p className="text-3xl font-bold">68%</p>
                  <p className="text-sm mt-1">Market Share: Tamil Nadu & Gujarat</p>
                </motion.div>
              </div>
              
              <p className="mt-6 text-blue-100 max-w-3xl mx-auto">
                India ranks 4th globally in wind power installation. The government's target of 140 GW wind capacity by 2030 
                is driving innovation in turbine technology, hybrid projects, and offshore wind development along the 
                7,600km coastline.
              </p>
            </div>
          </div>
        </motion.div>
        
        {/* Floating animated turbine */}
        <motion.div
          className="absolute right-10 bottom-10 hidden lg:block"
          animate={{ 
            rotate: 360,
          }}
          transition={{ 
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
        >
          <div className="relative w-24 h-24">
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-1 h-8 bg-gray-400 rounded-t-full"></div>
            <div className="absolute top-8 left-1/2 transform -translate-x-1/2 w-2 h-16 bg-gray-600 rounded-b-full"></div>
            <div className="absolute top-16 left-1/2 transform -translate-x-1/2 w-3 h-24 bg-gray-700 rounded-b-full"></div>
            <div className="absolute top-12 left-1/2 transform -translate-x-1/2 w-1 h-24 bg-blue-500 rounded-full"></div>
            <div className="absolute top-12 left-1/2 transform -translate-x-1/2 rotate-120 w-1 h-24 bg-blue-500 rounded-full"></div>
            <div className="absolute top-12 left-1/2 transform -translate-x-1/2 rotate-240 w-1 h-24 bg-blue-500 rounded-full"></div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default WindProductShowcase;
