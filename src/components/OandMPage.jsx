import React, { useState, useEffect } from 'react';
import { Link } from "react-router-dom";

const OandMPage = () => {
  const [activeTab, setActiveTab] = useState('solar');
  const [animatedValues, setAnimatedValues] = useState({
    uptime: 0,
    performanceGain: 0,
    costReduction: 0
  });

  // Animate statistics on load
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

    animate(98.7, 2000, 'uptime');
    animate(25, 1500, 'performanceGain');
    animate(30, 1800, 'costReduction');
  }, []);

  const services = {
    solar: [
      {
        title: "Preventive Maintenance",
        description: "Scheduled inspections and component testing to prevent failures before they occur",
        details: [
          "IV curve tracing and thermographic inspections",
          "Inverter performance validation",
          "Structural integrity assessments",
          "Electrical safety testing"
        ]
      },
      {
        title: "Performance Assessments",
        description: "Comprehensive analysis of system efficiency and degradation rates",
        details: [
          "PR (Performance Ratio) calculations",
          "Degradation rate analysis",
          "Soiling loss quantification",
          "Mismatch and hot spot detection"
        ]
      },
      {
        title: "Monthly Cleaning Programs",
        description: "Optimized cleaning schedules based on site-specific soiling rates",
        details: [
          "Deionized water robotic cleaning",
          "Emissivity-enhancing coatings",
          "Soiling station monitoring",
          "Waterless cleaning solutions"
        ]
      }
    ],
    wind: [
      {
        title: "Turbine Condition Monitoring",
        description: "Vibration analysis and oil monitoring for early fault detection",
        details: [
          "SCADA data analytics",
          "Blade inspection with drones",
          "Gearbox oil analysis",
          "Bearing temperature monitoring"
        ]
      },
      {
        title: "Predictive Maintenance",
        description: "Machine learning models to forecast component failures",
        details: [
          "Remaining useful life estimation",
          "Spare parts optimization",
          "Failure mode analysis",
          "Maintenance scheduling algorithms"
        ]
      },
      {
        title: "Performance Optimization",
        description: "Aerodynamic improvements and control system tuning",
        details: [
          "Yaw misalignment correction",
          "Rotor blade maintenance",
          "Power curve validation",
          "Grid compliance testing"
        ]
      }
    ]
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-cyan-700 to-emerald-800 text-white py-20 px-4 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="relative z-10">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fadeIn">
              Solar & Wind <span className="text-amber-300">Operations & Maintenance</span>
            </h1>
            <p className="text-xl max-w-3xl mb-8 animate-fadeIn delay-100">
              Maximizing your renewable energy asset performance through technical excellence
              and data-driven maintenance strategies
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <StatCard 
                value={`${animatedValues.uptime}%`} 
                label="System Uptime" 
                description="Average fleet availability"
                delay={200}
              />
              <StatCard 
                value={`${animatedValues.performanceGain}%`} 
                label="Performance Gain" 
                description="Typical improvement with our O&M"
                delay={400}
              />
              <StatCard 
                value={`${animatedValues.costReduction}%`} 
                label="O&M Cost Reduction" 
                description="Compared to reactive maintenance"
                delay={600}
              />
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 h-full w-1/2 bg-gradient-to-l from-amber-400/20 to-transparent"></div>
      </div>

      {/* Why O&M Matters */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              The Critical Importance of Professional O&M
            </h2>
            <div className="h-1 w-24 bg-cyan-600 mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <TechnicalPoint 
                title="Performance Degradation Mitigation"
                description="Solar PV systems typically degrade 0.5-1% annually without proper maintenance. Our programs limit degradation to 0.3% or less."
                icon="chart"
              />
              <TechnicalPoint 
                title="LCOE Reduction"
                description="Effective O&M reduces Levelized Cost of Energy (LCOE) by extending asset life and maintaining peak efficiency"
                icon="calculator"
              />
              <TechnicalPoint 
                title="Risk Management"
                description="Preventative maintenance reduces arc flash risks, fire hazards, and structural failures"
                icon="shield"
              />
              <TechnicalPoint 
                title="Data-Driven Optimization"
                description="SCADA analytics identify underperforming strings and optimize cleaning schedules"
                icon="analytics"
              />
            </div>
            
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-8 shadow-lg animate-float">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">O&M Impact on ROI</h3>
              <div className="relative h-64">
                <div className="absolute bottom-0 left-0 w-full">
                  {/* Performance chart */}
                  <div className="flex items-end justify-between h-48">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((year) => (
                      <div key={year} className="flex flex-col items-center w-10">
                        <div 
                          className="w-8 bg-gradient-to-t from-cyan-500 to-cyan-600 rounded-t transition-all duration-500 ease-out"
                          style={{ height: `${100 - (year * 5)}%` }}
                        ></div>
                        <div 
                          className="w-8 bg-gradient-to-t from-amber-500 to-amber-600 rounded-t mt-2 transition-all duration-700 ease-out"
                          style={{ height: `${100 - (year * 8)}%` }}
                        ></div>
                        <span className="mt-2 text-sm text-gray-600">Y{year}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex justify-center space-x-6 mt-8">
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-cyan-500 rounded-sm"></div>
                  <span className="ml-2 text-gray-700">With O&M Program</span>
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-amber-500 rounded-sm"></div>
                  <span className="ml-2 text-gray-700">Without O&M</span>
                </div>
              </div>
              <p className="mt-6 text-gray-600 text-center">
                Professional O&M maintains higher energy yield throughout asset lifespan
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Services Section */}
      <div className="py-16 bg-gradient-to-br from-gray-50 to-cyan-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-2">Our Technical Services</h2>
              <p className="text-gray-600">Specialized maintenance programs for each technology</p>
            </div>
            <div className="flex mt-4 md:mt-0">
              <button
                onClick={() => setActiveTab('solar')}
                className={`px-6 py-3 font-medium rounded-l-lg transition-colors ${
                  activeTab === 'solar'
                    ? 'bg-cyan-600 text-white'
                    : 'bg-white text-gray-700 border border-r-0 border-gray-300'
                }`}
              >
                Solar PV O&M
              </button>
              <button
                onClick={() => setActiveTab('wind')}
                className={`px-6 py-3 font-medium rounded-r-lg transition-colors ${
                  activeTab === 'wind'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-white text-gray-700 border border-l-0 border-gray-300'
                }`}
              >
                Wind Turbine O&M
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services[activeTab].map((service, index) => (
              <ServiceCard 
                key={index}
                title={service.title}
                description={service.description}
                details={service.details}
                index={index}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Maintenance Schedule */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Comprehensive Maintenance Schedule
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Our tiered approach ensures optimal performance throughout the year
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border border-gray-200 px-6 py-4 text-left">Activity</th>
                  <th className="border border-gray-200 px-6 py-4">Daily</th>
                  <th className="border border-gray-200 px-6 py-4">Weekly</th>
                  <th className="border border-gray-200 px-6 py-4">Monthly</th>
                  <th className="border border-gray-200 px-6 py-4">Quarterly</th>
                  <th className="border border-gray-200 px-6 py-4">Annual</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-200 px-6 py-4 font-medium">Performance Monitoring</td>
                  <td className="border border-gray-200 px-6 py-4 text-center">✓</td>
                  <td className="border border-gray-200 px-6 py-4 text-center"></td>
                  <td className="border border-gray-200 px-6 py-4 text-center"></td>
                  <td className="border border-gray-200 px-6 py-4 text-center"></td>
                  <td className="border border-gray-200 px-6 py-4 text-center"></td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border border-gray-200 px-6 py-4 font-medium">Remote Diagnostics</td>
                  <td className="border border-gray-200 px-6 py-4 text-center">✓</td>
                  <td className="border border-gray-200 px-6 py-4 text-center"></td>
                  <td className="border border-gray-200 px-6 py-4 text-center"></td>
                  <td className="border border-gray-200 px-6 py-4 text-center"></td>
                  <td className="border border-gray-200 px-6 py-4 text-center"></td>
                </tr>
                <tr>
                  <td className="border border-gray-200 px-6 py-4 font-medium">Panel/Turbine Cleaning</td>
                  <td className="border border-gray-200 px-6 py-4 text-center"></td>
                  <td className="border border-gray-200 px-6 py-4 text-center"></td>
                  <td className="border border-gray-200 px-6 py-4 text-center">✓</td>
                  <td className="border border-gray-200 px-6 py-4 text-center"></td>
                  <td className="border border-gray-200 px-6 py-4 text-center"></td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border border-gray-200 px-6 py-4 font-medium">Thermographic Inspection</td>
                  <td className="border border-gray-200 px-6 py-4 text-center"></td>
                  <td className="border border-gray-200 px-6 py-4 text-center"></td>
                  <td className="border border-gray-200 px-6 py-4 text-center"></td>
                  <td className="border border-gray-200 px-6 py-4 text-center">✓</td>
                  <td className="border border-gray-200 px-6 py-4 text-center"></td>
                </tr>
                <tr>
                  <td className="border border-gray-200 px-6 py-4 font-medium">Full System Assessment</td>
                  <td className="border border-gray-200 px-6 py-4 text-center"></td>
                  <td className="border border-gray-200 px-6 py-4 text-center"></td>
                  <td className="border border-gray-200 px-6 py-4 text-center"></td>
                  <td className="border border-gray-200 px-6 py-4 text-center"></td>
                  <td className="border border-gray-200 px-6 py-4 text-center">✓</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-16 bg-gradient-to-r from-cyan-700 to-emerald-800 text-white">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Optimize Your Renewable Energy Assets
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Contact our O&M specialists for a free technical assessment of your solar or wind installation
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link
                 to="/contact#contact-form"
                 className="bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 px-8 rounded-lg transition-all transform hover:scale-105 shadow-lg"
                  >
                  Request Assessment
                </Link>
            <button className="bg-transparent hover:bg-white/10 border-2 border-white text-white font-bold py-3 px-8 rounded-lg transition-all">
              Download Service Catalog
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Stat Card Component
const StatCard = ({ value, label, description, delay }) => (
  <div 
    className="bg-white/20 backdrop-blur-sm rounded-xl p-6 border border-white/30 shadow-lg transition-all hover:shadow-xl transform hover:-translate-y-1"
    style={{ animationDelay: `${delay}ms` }}
  >
    <div className="text-3xl font-bold mb-2 animate-countUp">{value}</div>
    <div className="text-lg font-semibold">{label}</div>
    <div className="text-sm opacity-80 mt-1">{description}</div>
  </div>
);

// Technical Point Component
const TechnicalPoint = ({ title, description, icon }) => (
  <div className="flex">
    <div className="flex-shrink-0 mt-1">
      <div className="bg-cyan-100 text-cyan-800 rounded-full p-3">
        {icon === 'chart' ? (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        ) : icon === 'calculator' ? (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
          </svg>
        ) : icon === 'shield' ? (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
        )}
      </div>
    </div>
    <div className="ml-4">
      <h3 className="text-xl font-bold text-gray-800">{title}</h3>
      <p className="text-gray-600 mt-2">{description}</p>
    </div>
  </div>
);

// Service Card Component
const ServiceCard = ({ title, description, details, index }) => (
  <div 
    className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden transform transition-all hover:-translate-y-2 hover:shadow-xl"
    style={{ transitionDelay: `${index * 100}ms` }}
  >
    <div className="p-6">
      <h3 className="text-xl font-bold text-gray-800 mb-3">{title}</h3>
      <p className="text-gray-600 mb-4">{description}</p>
      <ul className="space-y-2">
        {details.map((item, i) => (
          <li key={i} className="flex items-start">
            <svg className="h-5 w-5 text-cyan-500 mt-0.5 flex-shrink-0" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span className="ml-2 text-gray-700">{item}</span>
          </li>
        ))}
      </ul>
    </div>
    <div className="bg-gray-50 px-6 py-4 border-t border-gray-100">
      <button className="text-cyan-600 hover:text-cyan-800 font-medium flex items-center">
        Learn more
        <svg className="ml-1 h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
        </svg>
      </button>
    </div>
  </div>
);

export default OandMPage;
