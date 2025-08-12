// src/components/SolarRooftopPage.jsx
import React, { useState, useEffect, useRef } from 'react';
import { Link } from "react-router-dom";

const SolarRooftopPage = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [animatedValues, setAnimatedValues] = useState({
    savings: 0,
    capacity: 0,
    installations: 0
  });
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);
  
  // Testimonial data
  const testimonials = [
    {
      id: 1,
      name: "Rajesh Sharma",
      role: "Homeowner, Bangalore",
      content: "Installing solar panels was the best decision we made. Our electricity bills reduced by 80% in the first month itself. The government subsidy made it affordable too!",
      rating: 5
    },
    {
      id: 2,
      name: "Priya Patel",
      role: "Business Owner, Ahmedabad",
      content: "Our factory's energy costs were skyrocketing until we switched to solar. Now we save ₹2.5 lakhs monthly and have a reliable power source during outages.",
      rating: 5
    },
    {
      id: 3,
      name: "Arun Kumar",
      role: "School Administrator, Chennai",
      content: "Our school installed a 50kW solar system. Not only are we saving money, but we're also teaching students about renewable energy through a live example.",
      rating: 4
    }
  ];

  // Benefits data
  const benefits = [
    {
      id: 1,
      title: "Cost Savings",
      icon: "💰",
      description: "Drastically reduce your electricity bills by generating your own power",
      delay: "100"
    },
    {
      id: 2,
      title: "Energy Independence",
      icon: "🔋",
      description: "Reduce dependence on grid power and protect against price hikes",
      delay: "200"
    },
    {
      id: 3,
      title: "Environmental Impact",
      icon: "🌱",
      description: "Reduce carbon footprint with clean, renewable energy",
      delay: "300"
    },
    {
      id: 4,
      title: "Property Value",
      icon: "📈",
      description: "Increase your property value with a solar installation",
      delay: "400"
    },
    {
      id: 5,
      title: "Low Maintenance",
      icon: "🔧",
      description: "Solar systems require minimal maintenance once installed",
      delay: "500"
    },
    {
      id: 6,
      title: "Govt Incentives",
      icon: "🏛️",
      description: "Benefit from subsidies and tax incentives",
      delay: "600"
    }
  ];

  // Government initiatives
  const initiatives = [
    {
      id: 1,
      title: "PM Surya Ghar Muft Bijli Yojana",
      description: "Provides up to 300 units of free electricity every month with central financial assistance for residential rooftop solar",
      link: "https://pmsuryaghar.gov.in"
    },
    {
      id: 2,
      title: "Rooftop Solar Programme Phase II",
      description: "Aims to achieve 40 GW cumulative capacity by 2026 with CFA up to 40% for residential consumers",
      link: "https://mnre.gov.in/solar/schemes"
    },
    {
      id: 3,
      title: "State Subsidies",
      description: "Many states offer additional subsidies on top of central government schemes",
      link: "#"
    },
    {
      id: 4,
      title: "Net Metering Policies",
      description: "Sell excess electricity back to the grid through favorable net metering policies",
      link: "#"
    }
  ];

  // Why Rooftop Solar
  const whySolar = [
    {
      id: 1,
      title: "Optimal Space Utilization",
      description: "Rooftops are underutilized spaces perfect for solar panels without needing additional land"
    },
    {
      id: 2,
      title: "Proximity to Consumption",
      description: "Generate power where it's consumed, reducing transmission losses"
    },
    {
      id: 3,
      title: "Scalable Solutions",
      description: "Systems can be sized according to your energy needs and available roof space"
    },
    {
      id: 4,
      title: "Weather Resilience",
      description: "Solar panels continue to generate power even on cloudy days"
    }
  ];

  // Animated statistics
  useEffect(() => {
    const animate = (endValue, duration, property) => {
      let startTimestamp = null;
      const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const value = Math.floor(progress * endValue);
        setAnimatedValues(prev => ({ ...prev, [property]: value }));
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };
      window.requestAnimationFrame(step);
    };

    animate(80, 2000, 'savings');
    animate(50, 1500, 'capacity');
    animate(10000, 1800, 'installations');
  }, []);

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  // Visibility observer for animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  // Render star ratings
  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <span key={i} className={i < rating ? "text-yellow-400" : "text-gray-300"}>
        ★
      </span>
    ));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 overflow-hidden">
      {/* Hero Section */}
      <section 
        className="relative rounded-3xl overflow-hidden shadow-xl mb-16 bg-gradient-to-r from-blue-900 to-teal-800"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-teal-800/90"></div>
        <div className="relative z-10 text-white py-24 px-8 text-center">
          <h1 
            className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in-down"
            style={{ 
              animation: isVisible ? "fadeInDown 1s ease-out forwards" : "none",
              opacity: 0,
              transform: "translateY(-20px)"
            }}
          >
            Power Your Life with Solar Energy
          </h1>
          <p 
            className="text-xl max-w-2xl mx-auto mb-10 animate-fade-in-up delay-100"
            style={{ 
              animation: isVisible ? "fadeInUp 1s ease-out 0.3s forwards" : "none",
              opacity: 0,
              transform: "translateY(20px)"
            }}
          >
            Harness the power of the sun to reduce electricity bills, increase energy independence, and contribute to a cleaner planet
          </p>
            <Link
               to="/contact"
                className="bg-amber-400 hover:bg-amber-500 text-gray-900 font-bold py-3 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105 shadow-lg animate-pulse"
                style={{
                  animation: isVisible ? "pulse 2s infinite" : "none"
               }}
                 >
                 Get a Free Consultation
              </Link>
        </div>
        
        {/* Floating solar panels */}
        <div className="absolute bottom-0 left-0 right-0 h-32 opacity-30">
          {[...Array(10)].map((_, i) => (
            <div 
              key={i} 
              className="absolute top-0 w-24 h-32 border border-cyan-400/30"
              style={{ 
                left: `${i * 10}%`,
                animation: `floatHorizontal ${15 + i*2}s linear infinite`,
                animationDelay: `${i * 0.5}s`
              }}
            >
              <div className="w-full h-1/2 bg-gradient-to-b from-cyan-500/10 to-cyan-300/10"></div>
              <div className="w-full h-1/2 bg-gradient-to-b from-cyan-300/10 to-cyan-500/10"></div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Rooftop Solar Section */}
      <section className="mb-20" ref={sectionRef}>
        <div className="text-center mb-12">
          <h2 
            className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 animate-fade-in"
            style={{ 
              animation: isVisible ? "fadeIn 1s ease-out 0.5s forwards" : "none",
              opacity: 0
            }}
          >
            Why Choose Rooftop Solar?
          </h2>
          <div 
            className="w-24 h-1 bg-teal-500 mx-auto rounded-full animate-grow"
            style={{ 
              animation: isVisible ? "growWidth 1s ease-out 0.7s forwards" : "none",
              width: "0"
            }}
          ></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {whySolar.map((item) => (
            <div 
              key={item.id}
              className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group relative overflow-hidden"
              style={{ 
                animation: isVisible ? `fadeInUp 0.8s ease-out ${0.5 + item.id*0.1}s forwards` : "none",
                opacity: 0,
                transform: "translateY(20px)"
              }}
            >
              <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-teal-500 rounded-full opacity-0 group-hover:opacity-10 transition-opacity duration-500"></div>
              <div className="text-4xl mb-4 text-teal-500 group-hover:text-teal-600 transition-colors duration-300">0{item.id}</div>
              <h3 className="text-xl font-bold mb-3 text-gray-800 group-hover:text-teal-700 transition-colors duration-300">{item.title}</h3>
              <p className="text-gray-600 group-hover:text-gray-800 transition-colors duration-300">{item.description}</p>
              
              {/* Animated underline */}
              <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-teal-400 to-teal-600 w-0 group-hover:w-full transition-all duration-500"></div>
            </div>
          ))}
        </div>
      </section>

      {/* Benefits Section */}
      <section className="mb-20">
        <div className="text-center mb-12">
          <h2 
            className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 animate-fade-in"
            style={{ 
              animation: isVisible ? "fadeIn 1s ease-out 1s forwards" : "none",
              opacity: 0
            }}
          >
            Key Benefits of Solar Rooftop
          </h2>
          <div 
            className="w-24 h-1 bg-amber-400 mx-auto rounded-full animate-grow"
            style={{ 
              animation: isVisible ? "growWidth 1s ease-out 1.2s forwards" : "none",
              width: "0"
            }}
          ></div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit) => (
            <div 
              key={benefit.id}
              className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group"
              style={{ 
                animation: isVisible ? `fadeInUp 0.8s ease-out ${0.8 + benefit.id*0.1}s forwards` : "none",
                opacity: 0,
                transform: "translateY(20px)"
              }}
            >
              <div className="text-4xl mb-4 transition-transform duration-500 group-hover:scale-110 group-hover:text-amber-500">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800 group-hover:text-amber-600 transition-colors duration-300">{benefit.title}</h3>
              <p className="text-gray-600 group-hover:text-gray-800 transition-colors duration-300">{benefit.description}</p>
              
              {/* Animated background effect */}
              <div className="absolute inset-0 rounded-xl overflow-hidden z-[-1]">
                <div className="absolute -inset-1 bg-gradient-to-r from-amber-100 to-yellow-100 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Government Initiatives */}
      <section className="mb-20">
        <div className="text-center mb-12">
          <h2 
            className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 animate-fade-in"
            style={{ 
              animation: isVisible ? "fadeIn 1s ease-out 1.5s forwards" : "none",
              opacity: 0
            }}
          >
            Government Initiatives & Subsidies
          </h2>
          <div 
            className="w-24 h-1 bg-blue-500 mx-auto rounded-full animate-grow"
            style={{ 
              animation: isVisible ? "growWidth 1s ease-out 1.7s forwards" : "none",
              width: "0"
            }}
          ></div>
          <p 
            className="mt-4 text-gray-600 max-w-3xl mx-auto animate-fade-in"
            style={{ 
              animation: isVisible ? "fadeIn 1s ease-out 1.8s forwards" : "none",
              opacity: 0
            }}
          >
            The Indian government offers several schemes to make solar rooftop installations more affordable
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {initiatives.map((initiative) => (
            <div 
              key={initiative.id}
              className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-xl shadow-lg border border-blue-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group"
              style={{ 
                animation: isVisible ? `fadeInUp 0.8s ease-out ${1.5 + initiative.id*0.1}s forwards` : "none",
                opacity: 0,
                transform: "translateY(20px)"
              }}
            >
              <h3 className="text-xl font-bold mb-3 text-blue-700 group-hover:text-blue-900 transition-colors duration-300">{initiative.title}</h3>
              <p className="text-gray-700 mb-4 group-hover:text-gray-900 transition-colors duration-300">{initiative.description}</p>
              <a 
                href={initiative.link} 
                className="text-blue-600 font-medium hover:text-blue-800 inline-flex items-center transition-colors duration-300 group"
              >
                Learn more
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-1 transform group-hover:translate-x-1 transition-transform duration-300" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </a>
              
              {/* Government icon */}
              <div className="absolute top-4 right-4 text-blue-300 group-hover:text-blue-400 transition-colors duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="mb-20">
        <div className="text-center mb-12">
          <h2 
            className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 animate-fade-in"
            style={{ 
              animation: isVisible ? "fadeIn 1s ease-out 2s forwards" : "none",
              opacity: 0
            }}
          >
            What Our Customers Say
          </h2>
          <div 
            className="w-24 h-1 bg-amber-400 mx-auto rounded-full animate-grow"
            style={{ 
              animation: isVisible ? "growWidth 1s ease-out 2.2s forwards" : "none",
              width: "0"
            }}
          ></div>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <div 
            className="bg-white rounded-xl shadow-lg p-8 relative overflow-hidden transition-all duration-500"
            style={{ 
              animation: isVisible ? "fadeIn 1s ease-out 2.3s forwards" : "none",
              opacity: 0
            }}
          >
            <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-amber-100 opacity-50 animate-pulse-slow"></div>
            <div className="absolute -bottom-10 -left-10 w-32 h-32 rounded-full bg-teal-100 opacity-50 animate-pulse-slow" style={{animationDelay: '1s'}}></div>
            
            <div className="relative z-10">
              <div className="text-amber-400 text-5xl mb-4">"</div>
              <div className="transition-all duration-500 ease-in-out">
                <p className="text-xl text-gray-700 italic mb-6 min-h-[120px]">
                  {testimonials[currentTestimonial].content}
                </p>
                <div className="flex items-center">
                  <div className="bg-gray-200 border-2 border-dashed rounded-xl w-16 h-16 animate-pulse" />
                  <div className="ml-4">
                    <h4 className="font-bold text-lg">{testimonials[currentTestimonial].name}</h4>
                    <p className="text-gray-600">{testimonials[currentTestimonial].role}</p>
                    <div className="mt-1">
                      {renderStars(testimonials[currentTestimonial].rating)}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  currentTestimonial === index ? "bg-teal-500 scale-125" : "bg-gray-300"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section 
        className="bg-gradient-to-r from-teal-600 to-teal-800 rounded-3xl p-8 md:p-12 text-white text-center mb-16 shadow-xl"
        style={{ 
          animation: isVisible ? "fadeInUp 1s ease-out 2.5s forwards" : "none",
          opacity: 0,
          transform: "translateY(20px)"
        }}
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Go Solar?</h2>
        <p className="text-xl max-w-2xl mx-auto mb-8">
          Join thousands of satisfied customers who have reduced their electricity bills and carbon footprint
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link to="/contact">
  <button className="bg-white text-teal-700 hover:bg-gray-100 font-bold py-3 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105 shadow-lg">
    Schedule a Site Visit
  </button>
</Link>
          <button className="bg-transparent border-2 border-white hover:bg-white/10 text-white font-bold py-3 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105">
            Download Brochure
          </button>
        </div>
        
        {/* Floating sun animation */}
        <div className="absolute top-4 right-4 w-16 h-16 rounded-full bg-gradient-to-r from-amber-400 to-yellow-500 shadow-lg animate-float"></div>
      </section>

      {/* Animation styles */}
      <style jsx global>{`
        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes growWidth {
          from { width: 0; }
          to { width: 6rem; }
        }
        
        @keyframes pulse {
          0% { transform: scale(1); }
          50% { transform: scale(1.05); }
          100% { transform: scale(1); }
        }
        
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
          100% { transform: translateY(0px); }
        }
        
        @keyframes floatHorizontal {
          0% { transform: translateX(0); }
          100% { transform: translateX(-100%); }
        }
        
        @keyframes pulse-slow {
          0% { transform: scale(1); opacity: 0.5; }
          50% { transform: scale(1.1); opacity: 0.3; }
          100% { transform: scale(1); opacity: 0.5; }
        }
        
        @keyframes count {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default SolarRooftopPage;