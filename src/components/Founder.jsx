import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaLinkedin, FaTwitter, FaEnvelope, FaChevronDown, FaChevronUp, FaChevronRight } from 'react-icons/fa';

const Founder = ({ foundersData, teamMembersData, initiativesData }) => {
  // Default data if props aren't provided
  const founders = foundersData || [
    {
      name: "GK KRISHNAMURTHY",
      title: "Founder & CEO",
      qualification: "A Scicense Graduate",
      description: "Former energy consultant with a passion for sustainable development. Spearheaded 50+ commercial solar projects across South India.",
      vision: "Creating energy independence for India by bridging the gap between cutting-edge research and practical renewable energy solutions.",
      img: "/founder2-placeholder.jpg",
      social: {
        linkedin: "#",
        twitter: "#",
        email: "rajesh@company.com"
      },
      achievements: [
        "Named 'Top 40 Under 40' in Energy Sector",
        "Advisor to state government on renewable policies",
        "Raised $25M in funding for rural energy projects"
      ]
    },
    {
      name: "DILLESWARI N",
      title: "Co-Founder & CTO",
      qualification: "M.Tech in Electronics and Communications",
      description: "With over 15 years in renewable energy technologies, she pioneered solar microgrid solutions for rural India. Her technical expertise drives our innovation in smart energy systems.",
      vision: "To make renewable energy accessible and affordable for every Indian household through technological innovation and community empowerment.",
      img: "/founder1-placeholder.jpg",
      social: {
        linkedin: "#",
        twitter: "#",
        email: "dilleswari@company.com"
      },
      achievements: [
        "Recipient of National Energy Innovation Award 2020",
        "Published 12 research papers in renewable energy",
        "Led team that developed India's first village microgrid"
      ]
    }
  ];

  const teamMembers = teamMembersData || [
    { 
      name: "Arjun Patel", 
      role: "Lead Solar Engineer", 
      expertise: "Rooftop Installations",
      experience: "8 years",
      projects: "150+ installations",
      img: "/team1-placeholder.jpg"
    },
    { 
      name: "Priya Sharma", 
      role: "IoT Specialist", 
      expertise: "Smart Grid Systems",
      experience: "6 years",
      projects: "25 smart grid deployments",
      img: "/team2-placeholder.jpg"
    },
    { 
      name: "Vikram Singh", 
      role: "Project Manager", 
      expertise: "Large-scale Deployments",
      experience: "10 years",
      projects: "Managed 50MW capacity",
      img: "/team3-placeholder.jpg"
    },
    { 
      name: "Ananya Reddy", 
      role: "Research Head", 
      expertise: "Energy Storage",
      experience: "7 years",
      projects: "5 patent applications",
      img: "/team4-placeholder.jpg"
    },
    { 
      name: "Rahul Verma", 
      role: "Field Operations", 
      expertise: "Rural Electrification",
      experience: "5 years",
      projects: "100+ villages electrified",
      img: "/team5-placeholder.jpg"
    },
    { 
      name: "Neha Gupta", 
      role: "Customer Relations", 
      expertise: "Government Projects",
      experience: "4 years",
      projects: "20+ municipal contracts",
      img: "/team6-placeholder.jpg"
    }
  ];

  const initiatives = initiativesData || [
    {
      title: "Solar for All",
      description: "Providing affordable solar solutions to low-income households through innovative financing models.",
      impact: "10,000+ households powered"
    },
    {
      title: "Green Schools Program",
      description: "Installing solar panels in rural schools and providing energy education to students.",
      impact: "200 schools converted to solar"
    },
    {
      title: "Women in Energy",
      description: "Training and employing women from rural areas in solar panel installation and maintenance.",
      impact: "500+ women trained and employed"
    },
    {
      title: "Smart Village Initiative",
      description: "Creating self-sustaining smart villages with integrated renewable energy microgrids.",
      impact: "50 villages transformed"
    },
    {
      title: "Urban Rooftop Revolution",
      description: "Promoting large-scale adoption of rooftop solar in urban areas through incentives and awareness.",
      impact: "5MW of urban rooftop capacity added"
    },
    {
      title: "Agri-Solar Program",
      description: "Combining solar energy generation with agricultural activities for dual land use.",
      impact: "100 farmer partnerships established"
    }
  ];

  // State for expanded team member view
  const [expandedMember, setExpandedMember] = useState(null);

  // State for showing initiatives
  const [showInitiatives, setShowInitiatives] = useState(false);

  // State for each founder's active tab
  const [activeFounderTabs, setActiveFounderTabs] = useState(
    founders.reduce((acc, _, index) => ({ ...acc, [index]: 'profile' }), {})
  );

  const handleFounderTabChange = (founderIndex, tab) => {
    setActiveFounderTabs(prev => ({ ...prev, [founderIndex]: tab }));
  };

  return (
   <div
  className=" bg-[url('founder1.jpg')] bg-cover bg-center py-16 px-4 sm:px-6 lg:px-8"
>
      {/* Decorative background elements */}
      <div className="fixed inset-0 overflow-hidden opacity-10 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-emerald-200 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
        <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-0 left-1/2 w-64 h-64 bg-yellow-200 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000"></div>
      </div>

      <div className="max-w-7xl mx-auto relative">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl relative">
            <span className="relative inline-block">
              Our <span className="text-emerald-600">Visionary</span> Leadership
              <span className="absolute -bottom-2 left-0 w-full h-1 bg-emerald-500 transform scale-x-75"></span>
            </span>
          </h2>
          <p className="mt-3 max-w-2xl mx-auto text-xl text-white sm:mt-4">
            Driving India's renewable energy revolution with expertise and passion
          </p>
        </motion.div>

        {/* Founders Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
          {founders.map((founder, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-gradient-to-r from-neutral-100 to-stone-100 rounded-xl shadow-lg overflow-hidden relative z-10 hover:shadow-xl transition-shadow duration-300"
            >
              <div className="p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row gap-6">
                  <div className="flex-shrink-0">
                    <div className="relative">
                      <img
                        className="h-40 w-40 rounded-full object-cover border-4 border-emerald-100 shadow-md"
                        src={founder.img}
                        alt={founder.name}
                      />
                      <div className="absolute inset-0 rounded-full border-4 border-transparent hover:border-emerald-300 transition-all duration-300"></div>
                    </div>
                    <div className="flex justify-center mt-4 space-x-3">
                      {founder.social.linkedin && (
                        <a href={founder.social.linkedin} className="text-gray-500 hover:text-emerald-600 transition-colors">
                          <FaLinkedin size={20} />
                        </a>
                      )}
                      {founder.social.twitter && (
                        <a href={founder.social.twitter} className="text-gray-500 hover:text-emerald-600 transition-colors">
                          <FaTwitter size={20} />
                        </a>
                      )}
                      {founder.social.github && (
                        <a href={founder.social.github} className="text-gray-500 hover:text-emerald-600 transition-colors">
                          <FaGithub size={20} />
                        </a>
                      )}
                      {founder.social.email && (
                        <a href={`mailto:${founder.social.email}`} className="text-gray-500 hover:text-emerald-600 transition-colors">
                          <FaEnvelope size={20} />
                        </a>
                      )}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900">{founder.name}</h3>
                    <p className="text-emerald-600 font-medium">{founder.title}</p>
                    <p className="text-sm text-gray-500 mt-1">{founder.qualification}</p>
                    
                    {/* Founder Tabs */}
                    <div className="mt-4 border-b border-gray-200">
                      <nav className="-mb-px flex space-x-8">
                        <button
                          onClick={() => handleFounderTabChange(index, 'profile')}
                          className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${activeFounderTabs[index] === 'profile' ? 'border-emerald-500 text-emerald-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
                        >
                          Profile
                        </button>
                        <button
                          onClick={() => handleFounderTabChange(index, 'achievements')}
                          className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${activeFounderTabs[index] === 'achievements' ? 'border-emerald-500 text-emerald-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
                        >
                          Achievements
                        </button>
                      </nav>
                    </div>
                    
                    {/* Tab Content */}
                    <div className="mt-4">
                      {activeFounderTabs[index] === 'profile' ? (
                        <>
                          <p className="text-gray-600">{founder.description}</p>
                          <div className="mt-4 p-4 bg-emerald-50 rounded-lg border-l-4 border-emerald-500">
                            <p className="text-sm font-medium text-gray-800">
                              <span className="text-emerald-600 font-bold">Vision: </span>
                              {founder.vision}
                            </p>
                          </div>
                        </>
                      ) : (
                        <ul className="space-y-3">
                          {founder.achievements.map((achievement, i) => (
                            <li key={i} className="flex items-start">
                              <span className="flex-shrink-0 h-5 w-5 text-emerald-500 mr-2 mt-0.5">✓</span>
                              <span className="text-gray-700">{achievement}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Team Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-center mb-12 relative"
        >
          <h3 className="text-2xl font-bold text-white relative inline-block">
            <span className="relative z-10">
              Our <span className="text-emerald-600">Expert</span> Team
            </span>
            <span className="absolute bottom-0 left-0 w-full h-2 bg-emerald-100 z-0 transform -translate-y-1"></span>
          </h3>
          <p className="mt-2 text-lg text-white max-w-3xl mx-auto">
            Dedicated professionals driving innovation in renewable energy solutions
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className="bg-gradient-to-r from-blue-100 to-cyan-100 rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 to-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="p-6 relative z-10">
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0 relative">
                    <img
                      className="h-16 w-16 rounded-full object-cover border-2 border-white group-hover:border-emerald-200 transition-all duration-300 shadow-sm"
                      src={member.img}
                      alt={member.name}
                    />
                  </div>
                  <div className="flex-1 min-w-0 text-left">
                    <p className="text-lg font-medium text-gray-900 group-hover:text-emerald-800 transition-colors">{member.name}</p>
                    <p className="text-emerald-600 text-sm">{member.role}</p>
                    <p className="text-gray-500 text-sm mt-1">Specializes in: {member.expertise}</p>
                  </div>
                </div>
                
                {expandedMember === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    transition={{ duration: 0.3 }}
                    className="mt-4 pt-4 border-t border-gray-200"
                  >
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div>
                        <p className="text-gray-500">Experience</p>
                        <p className="font-medium">{member.experience}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Projects</p>
                        <p className="font-medium">{member.projects}</p>
                      </div>
                    </div>
                    <div className="mt-3 flex space-x-3">
                      <button className="inline-flex items-center px-3 py-1 border border-transparent text-xs font-medium rounded-full shadow-sm text-white bg-emerald-600 hover:bg-emerald-700 transition-colors">
                        View Profile
                      </button>
                      <button className="inline-flex items-center px-3 py-1 border border-gray-300 text-xs font-medium rounded-full shadow-sm text-gray-700 bg-white hover:bg-gray-50 transition-colors">
                        Contact
                      </button>
                    </div>
                  </motion.div>
                )}
                
                <div className="mt-4 flex justify-center">
                  <button 
                    onClick={() => setExpandedMember(expandedMember === index ? null : index)}
                    className="text-emerald-600 hover:text-emerald-800 text-sm font-medium flex items-center transition-colors"
                  >
                    {expandedMember === index ? (
                      <>
                        <FaChevronUp className="mr-1" /> Show less
                      </>
                    ) : (
                      <>
                        <FaChevronDown className="mr-1" /> Show more
                      </>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Renewable Energy Goals Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-20 bg-gradient-to-r from-emerald-600 to-emerald-800 rounded-xl shadow-xl overflow-hidden relative"
        >
          <div className="absolute inset-0 opacity-10 bg-[url('/path/to/grid-pattern.svg')]"></div>
          <div className="px-6 py-8 sm:px-8 sm:py-10 relative">
            <div className="text-center">
              <h3 className="text-xl font-extrabold text-white sm:text-2xl">
                Our Renewable Energy Goals
              </h3>
              <p className="mt-2 text-emerald-100 text-sm">
                Committed to sustainable energy solutions for a greener tomorrow
              </p>
              
              <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  "Achieve 100MW solar capacity by 2025",
                  "Electrify 500+ villages with microgrids",
                  "Reduce carbon footprint by 75% in operations"
                ].map((goal, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + index * 0.1 }}
                    className="bg-white/10 p-4 rounded-lg backdrop-blur-sm hover:bg-white/15 transition-colors"
                  >
                    <p className="text-sm font-medium text-white">{goal}</p>
                  </motion.div>
                ))}
              </div>
              
              <div className="mt-8">
                <button 
                  onClick={() => setShowInitiatives(!showInitiatives)}
                  className="inline-flex items-center px-5 py-2.5 border border-transparent text-sm font-medium rounded-md shadow-sm text-emerald-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transition-all hover:shadow-md"
                >
                  {showInitiatives ? 'Hide Initiatives' : 'Learn About Our Initiatives'}
                  <FaChevronRight className={`ml-2 transition-transform ${showInitiatives ? 'transform rotate-90' : ''}`} />
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Initiatives Section */}
        {showInitiatives && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            transition={{ duration: 0.3 }}
            className="mt-6 bg-[url('bannergkbre2.jpg')] bg-cover bg-center rounded-xl shadow-md overflow-hidden">
            <div className="px-6 py-8 sm:px-8 sm:py-10">
              <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">
                Our Key <span className="text-emerald-600">Initiatives</span>
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {initiatives.map((initiative, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-gray-50 rounded-lg p-6 hover:shadow-md transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className="flex items-start">
                      <div className="flex-shrink-0 bg-emerald-100 p-2 rounded-lg">
                        <div className="h-6 w-6 text-emerald-600">{(index + 1).toString().padStart(2, '0')}</div>
                      </div>
                      <div className="ml-4">
                        <h4 className="text-lg font-semibold text-emerald-700 mb-2">
                          {initiative.title}
                        </h4>
                        <p className="text-gray-600 mb-3">
                          {initiative.description}
                        </p>
                        <p className="text-sm text-emerald-600 font-medium">
                          Impact: {initiative.impact}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Founder;