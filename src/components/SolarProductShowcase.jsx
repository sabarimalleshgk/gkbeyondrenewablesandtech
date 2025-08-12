import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaSun, FaBolt, FaPlug, FaBoxOpen, FaChartLine, FaTachometerAlt, FaLeaf, FaBatteryFull } from 'react-icons/fa';

const SolarProductShowcase = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  
  // Solar product data based on India's market demands
  const solarProducts = [
    // Solar Panels (3 premium options)
    {
      id: 1,
      name: "Monocrystalline PERC Solar Panels",
      category: "panels",
      description: "High-efficiency modules with 22.8% conversion efficiency featuring Passivated Emitter Rear Cell technology, ideal for India's diverse climatic conditions with excellent low-light performance.",
      specifications: [
        "Power: 550W-600W",
        "Efficiency: 22.8%",
        "Temperature Coefficient: -0.34%/°C",
        "Warranty: 25-year linear performance guarantee"
      ],
      benefits: "Maximizes energy yield in limited space with anti-PID and anti-lepidation technology",
      features: ["Bifacial design", "Half-cut cell technology", "10-busbar configuration"],
      image: "/mono-perc-panel.jpg",
      demand: "Extreme (India's #1 panel choice for utility-scale projects)"
    },
    {
      id: 2,
      name: "Bifacial Solar Panels",
      category: "panels",
      description: "Double-glass modules capturing sunlight from both sides, generating up to 30% additional energy from ground reflection - perfect for India's high-irradiance regions.",
      specifications: [
        "Power: 535W-570W",
        "Bifacial Gain: 25-30%",
        "Frame: Anodized aluminum alloy",
        "Degradation: < 0.5% annually"
      ],
      benefits: "Ideal for high-albedo installations and elevated mounting structures",
      features: ["30mm tempered glass", "IP68 junction box", "Zero grid-induced degradation"],
      image: "/bifacial-panel.jpg",
      demand: "High (Especially in Rajasthan and Gujarat solar parks)"
    },
    {
      id: 3,
      name: "Thin-Film Solar Panels",
      category: "panels",
      description: "Lightweight, flexible modules with superior high-temperature performance and minimal degradation, perfect for industrial rooftops in India's hot climate.",
      specifications: [
        "Technology: CdTe",
        "Power: 420W-480W",
        "Temperature Coefficient: -0.21%/°C",
        "Weight: 15kg (50% lighter than crystalline)"
      ],
      benefits: "Maintains efficiency in temperatures up to 45°C+ common in Indian summers",
      features: ["Partial shading tolerance", "Low carbon footprint", "Dust-resistant surface"],
      image: "/thin-film-panel.jpg",
      demand: "Growing (Urban rooftop market)"
    },
    
    // Inverters (3 essential types)
    {
      id: 4,
      name: "Smart Hybrid Inverters",
      category: "inverters",
      description: "Grid-interactive inverters with battery backup capability featuring advanced grid-support functions mandated by India's latest renewable regulations.",
      specifications: [
        "Capacity: 3kW-10kW",
        "Efficiency: 98.6%",
        "MPPT Range: 120-1000V",
        "Communication: Wi-Fi/4G/GPRS"
      ],
      benefits: "Enables peak shaving and backup power during India's frequent grid outages",
      features: ["AI-powered energy management", "Volt/VAR control", "Anti-islanding protection"],
      image: "/hybrid-inverter.jpg",
      demand: "Extreme (Residential and commercial sectors)"
    },
    {
      id: 5,
      name: "String Inverters",
      category: "inverters",
      description: "Cost-effective solution for utility-scale solar farms with individual MPPT trackers for maximum energy harvest in uneven terrain.",
      specifications: [
        "Capacity: 100kW-250kW",
        "MPPT Inputs: 4-8",
        "Ingress Protection: IP66",
        "Grid Compliance: IEEE 1547-2018"
      ],
      benefits: "Reduces LCOE for large installations with modular design and easy maintenance",
      features: ["Dynamic reactive power control", "PID recovery", "Night-time reactive power"],
      image: "/string-inverter.jpg",
      demand: "High (Utility-scale projects)"
    },
    {
      id: 6,
      name: "Microinverters",
      category: "inverters",
      description: "Panel-level power optimization for complex rooftops, ensuring maximum production even under partial shading conditions common in urban India.",
      specifications: [
        "Power: 300W-750W",
        "Efficiency: 97.5%",
        "Warranty: 25 years",
        "Monitoring: Per-panel performance"
      ],
      benefits: "Eliminates single-point failure and optimizes each panel independently",
      features: ["Rapid shutdown compliant", "Plug-and-play installation", "Web-based monitoring"],
      image: "/microinverter.jpg",
      demand: "Growing (Residential and C&I segments)"
    },
    
    // Solar Cables (3 critical types)
    {
      id: 7,
      name: "UV-Resistant DC Solar Cables",
      category: "cables",
      description: "IS 17293:2020 certified cables with double XLPO insulation for 25+ year lifespan in India's harsh environmental conditions.",
      specifications: [
        "Voltage: 1.5kV DC",
        "Conductor: Tinned copper",
        "Temperature: -40°C to 120°C",
        "Protection: IP68"
      ],
      benefits: "Halogen-free formulation reduces fire risk and toxic emissions",
      features: ["UV/Ozone resistant", "Crush resistance: 3500N", "Flexibility: 5x cable diameter"],
      image: "/dc-cable.jpg",
      demand: "Extreme (Mandatory for all solar projects)"
    },
    {
      id: 8,
      name: "Floating Solar Cables",
      category: "cables",
      description: "Specialized submersible cables designed for India's growing floating solar market with superior resistance to moisture and chemicals.",
      specifications: [
        "Voltage: 1.8/3kV",
        "Insulation: XLPO",
        "Flotation: Integrated buoyancy",
        "Lifespan: 25 years underwater"
      ],
      benefits: "Maintains insulation integrity even when fully submerged",
      features: ["Alkali and acid resistant", "Anti-fungal", "Marine-grade protection"],
      image: "/floating-cable.jpg",
      demand: "High (Floating solar projects)"
    },
    {
      id: 9,
      name: "Solar AC Power Cables",
      category: "cables",
      description: "Grid-connection cables with E-beam cross-linking technology for enhanced thermal stability in India's high-temperature environments.",
      specifications: [
        "Voltage: 0.6/1kV",
        "Standards: IS 7098 (Part 1)",
        "Fire Rating: IEC 60332-3-24",
        "Conductor: Stranded copper"
      ],
      benefits: "Reduces transmission losses to <1% even at 45°C ambient temperatures",
      features: ["Low smoke zero halogen", "EMI shielded", "UV resistant"],
      image: "/ac-cable.jpg",
      demand: "Extreme (All grid-connected systems)"
    },
    
    // Combiner Boxes (3 essential types)
    {
      id: 10,
      name: "Smart Monitoring Combiner Boxes",
      category: "boxes",
      description: "IoT-enabled combiner boxes with string-level monitoring and remote diagnostics for India's large-scale solar farms.",
      specifications: [
        "Inputs: 12-24 strings",
        "Protection: 15kA surge",
        "Communication: RS485/Modbus",
        "Monitoring: Current/voltage per string"
      ],
      benefits: "Reduces O&M costs by 30% through predictive maintenance",
      features: ["Arc-fault detection", "Remote firmware updates", "IP65 enclosure"],
      image: "/smart-combiner.jpg",
      demand: "High (Utility-scale projects)"
    },
    {
      id: 11,
      name: "Waterproof Junction Boxes",
      category: "boxes",
      description: "NEMA 4X-rated enclosures with IP68 protection for India's monsoon-prone regions and agricultural solar installations.",
      specifications: [
        "Enclosure: UV-stabilized polycarbonate",
        "Protection: 10kA surge",
        "Terminals: DIN rail mounted",
        "Operating Temp: -25°C to 70°C"
      ],
      benefits: "Withstands heavy rainfall and high humidity without performance degradation",
      features: ["Dual-seal gaskets", "Corrosion-resistant hardware", "Drainage channels"],
      image: "/waterproof-box.jpg",
      demand: "Extreme (Agricultural solar under PM-KUSUM)"
    },
    {
      id: 12,
      name: "DC Combiner Boxes with Fused Protection",
      category: "boxes",
      description: "Compact solutions for rooftop solar with integrated DC disconnects and fused protection compliant with India's latest safety regulations.",
      specifications: [
        "Inputs: 4-8 strings",
        "Fuses: 15A gPV",
        "Voltage: 1500VDC",
        "Enclosure: Die-cast aluminum"
      ],
      benefits: "Prevents fire risks from reverse currents and fault conditions",
      features: ["Touch-safe fuse holders", "Visual fault indicators", "Weatherproof vents"],
      image: "/dc-combiner.jpg",
      demand: "High (Rooftop solar segment)"
    },
    
    // Additional High-Demand Products (3 crucial items)
    {
      id: 13,
      name: "String Monitoring Systems",
      category: "others",
      description: "Real-time performance monitoring at the string level with precision sensors to detect underperformance in India's large solar farms.",
      specifications: [
        "Accuracy: ±0.5%",
        "Channels: 4-32 strings",
        "Alerts: Automated anomaly detection",
        "Comms: LoRaWAN/4G/Ethernet"
      ],
      benefits: "Identifies faulty strings before they impact overall plant performance",
      features: ["Cloud-based dashboard", "Historical performance analysis", "API integration"],
      image: "/string-monitoring.jpg",
      demand: "Growing (Mandatory in new utility projects)"
    },
    {
      id: 14,
      name: "Bidirectional Energy Meters",
      category: "others",
      description: "Net/gross metering solutions with 0.5s accuracy for India's net metering policies and renewable energy accounting.",
      specifications: [
        "Accuracy: Class 0.5s",
        "Measurements: kWh, kW, kVA, kVAr, PF",
        "Certification: MID, ANSI C12.20",
        "Comms: Modbus, M-Bus, DLMS"
      ],
      benefits: "Precisely tracks energy export for accurate feed-in tariff calculations",
      features: ["Tamper detection", "Data logging", "Remote configuration"],
      image: "/energy-meter.jpg",
      demand: "Extreme (All grid-connected systems)"
    },
    {
      id: 15,
      name: "Solar Mounting Structures",
      category: "others",
      description: "Galvanized steel structures with patented wind-resistant design for India's diverse terrain and extreme weather conditions.",
      specifications: [
        "Material: G90 galvanized steel",
        "Wind Load: 150 km/h",
        "Tilt: 10°-35° adjustable",
        "Corrosion: 25-year warranty"
      ],
      benefits: "Reduces installation time by 40% with modular bolt-free design",
      features: ["Soil-specific foundations", "Single-axis tracking option", "No welding required"],
      image: "/mounting-structure.jpg",
      demand: "Extreme (All solar installations)"
    }
  ];

  const filteredProducts = activeCategory === 'all' 
    ? solarProducts 
    : solarProducts.filter(product => product.category === activeCategory);

  const categoryIcons = {
    panels: <FaSun className="text-amber-500" />,
    inverters: <FaPlug className="text-blue-500" />,
    cables: <FaBolt className="text-yellow-500" />,
    boxes: <FaBoxOpen className="text-emerald-500" />,
    others: <FaChartLine className="text-purple-500" />
  };

  return (
    <div className="bg-gradient-to-r from-violet-200 to-pink-300 py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Renewable energy background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          className="absolute top-20 left-1/4 w-80 h-80 bg-amber-200 rounded-full mix-blend-multiply filter blur-[100px] opacity-20"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
          className="absolute top-1/3 right-1/4 w-72 h-72 bg-emerald-200 rounded-full mix-blend-multiply filter blur-[100px] opacity-20"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
        <motion.div 
          className="absolute bottom-20 left-1/2 w-64 h-64 bg-blue-200 rounded-full mix-blend-multiply filter blur-[100px] opacity-20"
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 4 }}
        />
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
            India's <span className="text-emerald-600">Most Demanded</span> Solar Products
          </h2>
          <p className="mt-4 max-w-3xl mx-auto text-xl text-gray-600">
            High-performance components powering India's 107.94 GW solar capacity and growing
          </p>
        </motion.div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`px-4 py-2 rounded-full font-medium flex items-center gap-2 ${
              activeCategory === 'all' 
                ? 'bg-gradient-to-r from-emerald-600 to-cyan-600 text-white shadow-lg' 
                : 'bg-white text-gray-700 shadow-md hover:shadow-lg'
            }`}
            onClick={() => setActiveCategory('all')}
          >
            <FaSun className="text-amber-500" />
            All Products
          </motion.button>
          
          {Object.entries(categoryIcons).map(([category, icon]) => (
            <motion.button
              key={category}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-4 py-2 rounded-full font-medium flex items-center gap-2 ${
                activeCategory === category 
                  ? 'bg-gradient-to-r from-emerald-600 to-cyan-600 text-white shadow-lg' 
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
              whileHover={{ y: -10, boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)' }}
              className="bg-white/90 backdrop-blur-sm rounded-xl shadow-lg overflow-hidden border border-gray-100"
            >
              <div className="relative h-56 bg-gray-100 overflow-hidden">
                <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full h-full" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                <div className="absolute bottom-4 left-4">
                  <h3 className="text-xl font-bold text-white">{product.name}</h3>
                  <div className="flex gap-2 mt-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      product.demand.includes('Extreme') 
                        ? 'bg-red-500 text-white' 
                        : product.demand.includes('High') 
                          ? 'bg-amber-500 text-white' 
                          : 'bg-emerald-500 text-white'
                    }`}>
                      {product.demand.split(' ')[0]} Demand
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <p className="text-gray-600 mb-4">{product.description}</p>
                
                <div className="mb-4">
                  <h4 className="font-medium text-gray-900 mb-2 flex items-center">
                    <FaBolt className="mr-2 text-amber-500" />
                    Key Specifications:
                  </h4>
                  <ul className="space-y-1 text-sm text-gray-600">
                    {product.specifications.map((spec, i) => (
                      <li key={i} className="flex items-start">
                        <span className="text-emerald-500 mr-2">•</span>
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2 flex items-center">
                      <FaLeaf className="mr-2 text-emerald-500" />
                      Benefits:
                    </h4>
                    <p className="text-sm text-gray-600">{product.benefits}</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2 flex items-center">
                      <FaBatteryFull className="mr-2 text-blue-500" />
                      Key Features:
                    </h4>
                    <ul className="space-y-1 text-sm text-gray-600">
                      {product.features.map((feature, i) => (
                        <li key={i} className="flex items-start">
                          <span className="text-emerald-500 mr-2">✓</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                
                {/* Updated button section with straight row layout */}
                <div className="mt-4 flex flex-col">
                  <div className="text-sm font-medium text-gray-700 mb-2">
                    {product.demand}
                  </div>
                  <div className="flex gap-2">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-4 py-2 bg-white border border-emerald-600 text-emerald-600 rounded-lg font-medium hover:bg-emerald-50 flex-1 text-center"
                    >
                      Specifications
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-4 py-2 bg-gradient-to-r from-emerald-600 to-cyan-600 text-white rounded-lg font-medium hover:from-emerald-700 hover:to-cyan-700 shadow-md flex-1 text-center"
                    >
                      Enquire Now
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Market Summary */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-16 bg-gradient-to-r from-emerald-600 to-cyan-600 rounded-2xl shadow-xl overflow-hidden"
        >
          <div className="px-6 py-8 sm:px-8 sm:py-10">
            <div className="text-center text-white">
              <h3 className="text-2xl font-extrabold sm:text-3xl mb-4">
                India's Solar Market Growth
              </h3>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                <div className="bg-white/10 p-4 rounded-xl backdrop-blur-sm border border-emerald-500/30">
                  <p className="text-3xl font-bold">107.94 GW</p>
                  <p className="text-sm mt-1">Installed Solar Capacity (April 2025)</p>
                </div>
                <div className="bg-white/10 p-4 rounded-xl backdrop-blur-sm border border-emerald-500/30">
                  <p className="text-3xl font-bold">30.7 GW</p>
                  <p className="text-sm mt-1">New Installations (2024)</p>
                </div>
                <div className="bg-white/10 p-4 rounded-xl backdrop-blur-sm border border-emerald-500/30">
                  <p className="text-3xl font-bold">280 GW</p>
                  <p className="text-sm mt-1">2030 Solar Target</p>
                </div>
                <div className="bg-white/10 p-4 rounded-xl backdrop-blur-sm border border-emerald-500/30">
                  <p className="text-3xl font-bold">19%</p>
                  <p className="text-sm mt-1">Renewable Share in Power Mix (June 2025)</p>
                </div>
              </div>
              
              <p className="mt-6 text-emerald-100 max-w-3xl mx-auto">
                India's solar market is expanding at unprecedented rates, with 33% year-on-year growth in 2024. 
                This growth is driving demand for high-quality solar components that meet India's unique environmental 
                conditions and regulatory standards.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default SolarProductShowcase;