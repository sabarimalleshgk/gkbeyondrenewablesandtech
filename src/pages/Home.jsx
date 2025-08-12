import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import PageWrapper from "../components/PageWrapper";
import WhyChooseUs from '../components/WhyChooseUs';


const clients = [
  {
    id: 1,
    name: "EcoTech",
    value: "25MW",
    location: "Andhra Pradesh",
    desc: "Leading solar partner for residential setups with our remote monitoring system, reducing energy costs by 42% annually.",
    logo: "/client1.png",
  },
  {
    id: 2,
    name: "SunNova",
    value: "40MW",
    location: "Tamil Nadu",
    desc: "Industrial smart grid implementations featuring our AI-powered O&M services, increasing uptime by 18%.",
    logo: "/client2.png",
  },
  {
    id: 3,
    name: "GreenVolt",
    value: "18MW",
    location: "Karnataka",
    desc: "Renewable consultancy and development with our subsidy navigation platform, securing funding for 15 projects.",
    logo: "/client3.png",
  },
  {
    id: 4,
    name: "WindSphere",
    value: "30MW",
    location: "Telangana",
    desc: "Wind and hybrid power solutions with our predictive maintenance technology, reducing downtime by 27%.",
    logo: "/client4.png",
  },
  {
    id: 5,
    name: "AgriPower",
    value: "15MW",
    location: "Maharashtra",
    desc: "Solar-powered irrigation systems with remote management, reducing water usage by 35%.",
    logo: "/client5.png",
  },
  {
    id: 6,
    name: "UrbanRenew",
    value: "22MW",
    location: "Andhra Pradesh",
    desc: "Commercial rooftop solar plants using our A-Z installation and monitoring services.",
    logo: "/client6.png",
  },
  {
    id: 7,
    name: "CoastalEnergy",
    value: "12MW",
    location: "Andhra Pradesh",
    desc: "Wind and hybrid power solutions with our predictive maintenance technology, reducing downtime by 27%.",
    logo: "/client7.png",
  },
  {
    id: 8,
    name: "MountainPower",
    value: "8MW",
    location: "Telangana",
    desc: "High-altitude solar solutions with specialized O&M services for challenging terrain.",
    logo: "/client8.png",
  }
];

const Home = () => {
  const [isGridVisible, setIsGridVisible] = useState(false);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsGridVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const gridElement = document.querySelector('#impact-grid');
    if (gridElement) observer.observe(gridElement);
    
    return () => observer.disconnect();
  }, []);

  // Container animations
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  // Item animations
  const item = {
    hidden: { y: 50, opacity: 0 },
    show: { 
      y: 0, 
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 80,
        damping: 15
      }
    }
  };

  return (
    <PageWrapper>
      <div className="w-full min-h-screen bg-white overflow-hidden">

        {/* Hero Section */}
        <div
          className="relative h-screen w-full bg-cover bg-center flex items-center justify-center"
          style={{
            backgroundImage: "url('/bannergkbre2.jpg')",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-transparent z-0" />

          <div className="text-center z-10 px-6 py-8 backdrop-blur-sm bg-white/10 rounded-xl shadow-xl border border-white/20">
            <motion.h1
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-tight"
              initial={{ opacity: 0, y: -40, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
            >
              Powering the Future with{" "}
              <span className="bg-green-600 px-2 py-1 rounded-md text-white inline-block">
                Renewable Energy
              </span>
            </motion.h1>

            <motion.p
              className="text-lg sm:text-xl md:text-2xl mt-6 text-white font-medium bg-gradient-to-r from-emerald-500 to-yellow-400 inline-block px-5 py-3 rounded-lg shadow-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              Every part of <span className="font-bold">geo</span> wants to thrive 🌿
            </motion.p>

            <motion.p
              className="mt-4 text-gray-200 text-sm sm:text-base"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.5 }}
            >
              GK Beyond Renewables | Solar | Wind | Smart Solutions
            </motion.p>
          </div>

          {/* CTA Button */}
          <motion.div
            className="absolute bottom-12 left-12 z-10"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.6 }}
          >
            <motion.button
              whileHover={{
                scale: 1.1,
                boxShadow: "0 0 25px rgba(34,197,94,0.7)",
              }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="relative bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-semibold px-6 py-3 rounded-full shadow-lg transition-all duration-300"
            >
              <span className="relative z-10">🌱 Explore Solutions</span>
              <span className="absolute inset-0 rounded-full border border-white/30 animate-ping" />
            </motion.button>
          </motion.div>
        </div>

        {/* Enhanced Client/Features Grid Section */}
        <div 
          id="impact-grid"
          className="relative py-24 px-4 sm:px-6 lg:px-12 border-t border-gray-300 dark:border-gray-700 overflow-hidden"
          style={{
            backgroundImage: "url('/gkreclientbg.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundAttachment: "fixed",
            minHeight: "100vh"
          }}
        >
          {/* Animated gradient overlay */}
          <div className="absolute inset-0 z-0 overflow-hidden">
            <motion.div 
              className="absolute inset-0 bg-gradient-to-br from-green-900/30 via-teal-800/20 to-amber-900/20"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 2 }}
            />
            
            {/* Subtle moving particles */}
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute rounded-full bg-white/10"
                style={{
                  width: Math.random() * 10 + 2,
                  height: Math.random() * 10 + 2,
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                }}
                animate={{
                  y: [0, Math.random() * 40 - 20],
                  x: [0, Math.random() * 40 - 20],
                  opacity: [0.2, 0.8, 0.2],
                }}
                transition={{
                  duration: Math.random() * 10 + 5,
                  repeat: Infinity,
                  repeatType: "reverse",
                  delay: Math.random() * 5,
                }}
              />
            ))}
          </div>

          {/* Content */}
          <div className="relative z-10 max-w-7xl mx-auto">
            {/* Animated title */}
            <motion.div 
              className="text-center mb-20"
              initial={{ opacity: 0, y: -30 }}
              animate={isGridVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <motion.h2 
                className="text-4xl sm:text-5xl font-bold text-white mb-4 tracking-tight"
                initial={{ opacity: 0 }}
                animate={isGridVisible ? { opacity: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                Our Renewable Impact
              </motion.h2>
              <motion.div 
                className="w-32 h-1 bg-gradient-to-r from-green-400 to-amber-300 mx-auto rounded-full"
                initial={{ width: 0 }}
                animate={isGridVisible ? { width: "8rem" } : {}}
                transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
              />
            </motion.div>

            {/* Animated grid */}
            <motion.div 
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
              variants={container}
              initial="hidden"
              animate={isGridVisible ? "show" : "hidden"}
            >
              {clients.map((client) => (
                <motion.div
                  key={client.id}
                  variants={item}
                  className="group relative bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm p-6 border border-white/20 shadow-xl rounded-xl overflow-hidden hover:shadow-2xl transition-all duration-500"
                  whileHover={{ 
                    y: -10,
                    scale: 1.03,
                    borderColor: "rgba(163, 230, 53, 0.5)",
                    boxShadow: "0 25px 50px -12px rgba(16, 185, 129, 0.25)"
                  }}
                >
                  {/* Hover shine effect */}
                  <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute -inset-y-full -inset-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700 group-hover:-translate-x-[70%] rotate-12" />
                  </div>
                  
                  {/* Logo + Title */}
                  <div className="flex items-center gap-4 mb-4 relative z-10">
                    <motion.div 
                      className="bg-gray-200 border-2 border-dashed rounded-xl w-16 h-16 flex items-center justify-center"
                      whileHover={{ rotate: 5, scale: 1.1 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <img
                        src={client.logo}
                        alt={client.name}
                        className="h-12 w-12 object-cover"
                      />
                    </motion.div>
                    <div>
                      <h3 className="text-lg font-bold text-white">{client.name}</h3>
                      <p className="text-sm text-amber-300">
                        {client.value} · {client.location}
                      </p>
                    </div>
                  </div>

                  {/* Description */}
                  <motion.p 
                    className="text-sm text-white/90 mb-6 relative z-10 line-clamp-3 group-hover:line-clamp-none transition-all duration-500"
                    whileHover={{ color: "rgba(255, 255, 255, 1)" }}
                  >
                    {client.desc}
                  </motion.p>

                  {/* Animated Underline */}
                  <motion.div 
                    className="h-1 w-20 bg-gradient-to-r from-green-400 via-lime-300 to-amber-300 rounded-full"
                    initial={{ scaleX: 0, originX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                  />
                  
                  {/* Floating icons */}
                  <div className="absolute bottom-4 right-4 opacity-20 group-hover:opacity-40 transition-opacity">
                    <motion.svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      className="h-8 w-8 text-green-400"
                      fill="none" 
                      viewBox="0 0 24 24" 
                      stroke="currentColor"
                      animate={{ 
                        rotate: [0, 5, 0, -5, 0],
                        y: [0, -5, 0]
                      }}
                      transition={{ 
                        duration: 4, 
                        repeat: Infinity,
                        repeatType: "reverse"
                      }}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                    </motion.svg>
                  </div>
                </motion.div>
              ))}
            </motion.div>
            
            {/* Stats footer */}
            <motion.div 
              className="mt-20 text-center"
              initial={{ opacity: 0, y: 30 }}
              animate={isGridVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 1 }}
            >
              <div className="inline-flex flex-wrap justify-center gap-8 md:gap-16">
                <div className="text-center">
                  <motion.div 
                    className="text-4xl font-bold text-green-400 mb-2"
                    animate={isGridVisible ? { scale: [1, 1.1, 1] } : { scale: 1 }}
                    transition={{ duration: 1.5, repeat: Infinity, repeatType: "reverse" }}
                  >
                    45+
                  </motion.div>
                  <div className="text-white/80">MW Installed</div>
                </div>
                <div className="text-center">
                  <motion.div 
                    className="text-4xl font-bold text-lime-300 mb-2"
                    animate={isGridVisible ? { scale: [1, 1.1, 1] } : { scale: 1 }}
                    transition={{ duration: 1.5, delay: 0.3, repeat: Infinity, repeatType: "reverse" }}
                  >
                    120+
                  </motion.div>
                  <div className="text-white/80">Projects Completed</div>
                </div>
                <div className="text-center">
                  <motion.div 
                    className="text-4xl font-bold text-amber-300 mb-2"
                    animate={isGridVisible ? { scale: [1, 1.1, 1] } : { scale: 1 }}
                    transition={{ duration: 1.5, delay: 0.6, repeat: Infinity, repeatType: "reverse" }}
                  >
                    98%
                  </motion.div>
                  <div className="text-white/80">Uptime Guarantee</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        <WhyChooseUs />
        {/* Vision and Mission Section - Renewable Energy Focus */}
<section className="py-16 bg-gradient-to-br from-green-900 via-emerald-800 to-teal-900 relative overflow-hidden">
    {/* Animated renewable energy elements */}
    <div className="absolute inset-0 overflow-hidden">
        {/* Wind turbine animation */}
        <div className="absolute top-10 left-1/4 animate-spin-slow">
            <div className="w-8 h-2 bg-white rounded-full"></div>
            <div className="w-8 h-2 bg-white rounded-full transform rotate-60 origin-left"></div>
            <div className="w-8 h-2 bg-white rounded-full transform rotate-120 origin-left"></div>
        </div>
        
        {/* Solar panel animation */}
        <div className="absolute bottom-20 right-1/3">
            <div className="w-16 h-1 bg-yellow-300 animate-pulse"></div>
            <div className="w-16 h-1 bg-yellow-300 animate-pulse mt-1"></div>
            <div className="w-16 h-1 bg-yellow-300 animate-pulse mt-1"></div>
        </div>
        
        {/* Floating energy bubbles */}
        {[...Array(8)].map((_, i) => (
            <div 
                key={i}
                className="absolute rounded-full bg-white/10"
                style={{
                    width: `${Math.random() * 8 + 4}px`,
                    height: `${Math.random() * 8 + 4}px`,
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    animation: `float ${Math.random() * 10 + 10}s linear infinite`,
                    animationDelay: `${Math.random() * 5}s`
                }}
            ></div>
        ))}
    </div>

    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <h2 className="text-4xl font-extrabold text-white mb-2">Our <span className="text-green-300">Sustainable</span> Vision</h2>
        <div className="w-20 h-1 bg-green-400 mb-8"></div>
        
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {/* Mission Card */}
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 transition-all duration-300 hover:bg-white/20 hover:scale-105 hover:shadow-lg border border-white/10 group">
                <div className="flex items-center justify-center h-12 w-12 rounded-md bg-green-500 text-white transform transition-transform duration-300 group-hover:rotate-12">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5"
                        stroke="currentColor" className="w-6 h-6">
                        <path strokeLinecap="round" strokeLinejoin="round"
                            d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0012 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75z" />
                    </svg>
                </div>
                <div className="mt-5">
                    <h3 className="text-lg font-medium text-green-300">Mission</h3>
                    <p className="mt-2 text-base text-white/90 group-hover:text-white">To revolutionize energy consumption through sustainable innovation and global collaboration for a greener planet.</p>
                </div>
            </div>
            
            {/* Values Card */}
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 transition-all duration-300 hover:bg-white/20 hover:scale-105 hover:shadow-lg border border-white/10 group">
                <div className="flex items-center justify-center h-12 w-12 rounded-md bg-green-500 text-white transform transition-transform duration-300 group-hover:rotate-12">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5"
                        stroke="currentColor" className="w-6 h-6">
                        <path strokeLinecap="round" strokeLinejoin="round"
                            d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
                    </svg>
                </div>
                <div className="mt-5">
                    <h3 className="text-lg font-medium text-green-300">Values</h3>
                    <p className="mt-2 text-base text-white/90 group-hover:text-white">We champion environmental stewardship, sustainable growth, and ethical innovation for climate-positive solutions.</p>
                </div>
            </div>
            
            {/* Vision Card */}
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 transition-all duration-300 hover:bg-white/20 hover:scale-105 hover:shadow-lg border border-white/10 group">
                <div className="flex items-center justify-center h-12 w-12 rounded-md bg-green-500 text-white transform transition-transform duration-300 group-hover:rotate-12">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5"
                        stroke="currentColor" className="w-6 h-6">
                        <path strokeLinecap="round" strokeLinejoin="round"
                            d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                </div>
                <div className="mt-5">
                    <h3 className="text-lg font-medium text-green-300">Vision</h3>
                    <p className="mt-2 text-base text-white/90 group-hover:text-white">A carbon-neutral future powered by 100% renewable energy, where technology harmonizes with nature to combat climate change.</p>
                </div>
            </div>
        </div>
    </div>

    {/* Custom animations using Tailwind */}
    <style jsx global>{`
        @keyframes spin-slow {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }
        @keyframes float {
            0% { transform: translateY(0) translateX(0); opacity: 1; }
            50% { transform: translateY(-100px) translateX(20px); opacity: 0.8; }
            100% { transform: translateY(-200px) translateX(0); opacity: 0; }
        }
        .animate-spin-slow {
            animation: spin-slow 8s linear infinite;
        }
    `}</style>
</section>

        
       
        
        
      </div>
    </PageWrapper>
  );
};

export default Home;





 