import { useState } from "react";
import { NavLink } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [isSolutionsOpen, setIsSolutionsOpen] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileSolutionsOpen, setIsMobileSolutionsOpen] = useState(false);
  const [isMobileProductsOpen, setIsMobileProductsOpen] = useState(false);

  const linkClasses = ({ isActive }) =>
    `hover:text-blue-700 transition duration-300 ease-in-out ${
      isActive ? "text-blue-800 font-semibold" : "text-gray-700"
    }`;

  const mobileLinkClasses = ({ isActive }) =>
    `block py-2 hover:text-blue-700 transition duration-300 ${
      isActive ? "text-blue-800 font-semibold" : "text-gray-700"
    }`;

  const dropdownVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        duration: 0.2,
        staggerChildren: 0.1
      } 
    },
    exit: { 
      opacity: 0, 
      y: -10, 
      transition: { 
        duration: 0.2 
      } 
    },
  };

  const mobileDropdownVariants = {
    hidden: { height: 0, opacity: 0 },
    visible: { 
      height: "auto", 
      opacity: 1,
      transition: { 
        duration: 0.3,
        ease: "easeInOut"
      } 
    },
    exit: { 
      height: 0, 
      opacity: 0,
      transition: { 
        duration: 0.3,
        ease: "easeInOut"
      } 
    },
  };

  const closeAllMenus = () => {
    setIsMobileMenuOpen(false);
    setIsMobileSolutionsOpen(false);
    setIsMobileProductsOpen(false);
  };

  return (
    <header className="sticky top-0 bg-white shadow-md z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
        <NavLink to="/" className="flex items-center space-x-2">
          <motion.img
            src="/gklogokavya1.jpg"
            alt="Dexler Energy"
            className="h-10 w-auto object-contain sm:h-12 md:h-11 lg:h-10"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.3 }}
          />
        </NavLink>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
          <NavLink to="/" className={`${linkClasses} px-2 py-1`}>Home</NavLink>
          <NavLink to="/about" className={`${linkClasses} px-2 py-1`}>About Us</NavLink>
          <NavLink to="/founderpage" className={`${linkClasses} px-2 py-1`}>Founder</NavLink>

          {/* Solutions Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setIsSolutionsOpen(true)}
            onMouseLeave={() => setIsSolutionsOpen(false)}
          >
            <button className="flex items-center hover:text-blue-700 transition px-2 py-1">
              Our Solutions <ChevronDown className="w-4 h-4 ml-1" />
            </button>
            <AnimatePresence>
              {isSolutionsOpen && (
                <motion.div
                  className="absolute left-0 mt-2 w-48 bg-white border rounded shadow-lg py-2 z-50"
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  variants={dropdownVariants}
                >
                  <NavLink to="/solutions/remote-monitoring" className="block px-4 py-2 hover:bg-gray-100">Remote Monitoring</NavLink>
                  <NavLink to="/solutions/solar-rooftop" className="block px-4 py-2 hover:bg-gray-100">Solar Rooftop</NavLink>
                  <NavLink to="/solutions/o-and-m" className="block px-4 py-2 hover:bg-gray-100">O and M</NavLink>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Products Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setIsProductsOpen(true)}
            onMouseLeave={() => setIsProductsOpen(false)}
          >
            <button className="flex items-center hover:text-blue-700 transition px-2 py-1">
              Products <ChevronDown className="w-4 h-4 ml-1" />
            </button>
            <AnimatePresence>
              {isProductsOpen && (
                <motion.div
                  className="absolute left-0 mt-2 w-48 bg-white border rounded shadow-lg py-2 z-50"
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  variants={dropdownVariants}
                >
                  <NavLink to="/products/solar-products" className="block px-4 py-2 hover:bg-gray-100">Solar Products</NavLink>
                  <NavLink to="/products/wind-products" className="block px-4 py-2 hover:bg-gray-100">Wind Products</NavLink>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <NavLink to="/contact" className={`${linkClasses} px-2 py-1`}>Contact Us</NavLink>
        </nav>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 rounded-md text-gray-700 hover:bg-gray-100 focus:outline-none"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="md:hidden bg-white px-4 border-t"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="py-4 space-y-3 text-sm font-medium">
              <NavLink 
                to="/" 
                className={mobileLinkClasses}
                onClick={closeAllMenus}
              >
                Home
              </NavLink>
              
              <NavLink 
                to="/about" 
                className={mobileLinkClasses}
                onClick={closeAllMenus}
              >
                About Us
              </NavLink>
              
              <NavLink 
                to="/founderpage" 
                className={mobileLinkClasses}
                onClick={closeAllMenus}
              >
                Founder
              </NavLink>

              {/* Mobile Solutions Dropdown */}
              <div className="pt-1">
                <button 
                  className="flex items-center justify-between w-full py-2 hover:text-blue-700 transition"
                  onClick={() => setIsMobileSolutionsOpen(!isMobileSolutionsOpen)}
                >
                  <span>Our Solutions</span>
                  <ChevronDown 
                    className={`w-4 h-4 ml-1 transition-transform duration-300 ${
                      isMobileSolutionsOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                
                <AnimatePresence>
                  {isMobileSolutionsOpen && (
                    <motion.div
                      className="overflow-hidden pl-4"
                      variants={mobileDropdownVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                    >
                      <NavLink 
                        to="/solutions/remote-monitoring" 
                        className={mobileLinkClasses}
                        onClick={closeAllMenus}
                      >
                        Remote Monitoring
                      </NavLink>
                      <NavLink 
                        to="/solutions/solar-rooftop" 
                        className={mobileLinkClasses}
                        onClick={closeAllMenus}
                      >
                        Solar Rooftop
                      </NavLink>
                      <NavLink 
                        to="/solutions/o-and-m" 
                        className={mobileLinkClasses}
                        onClick={closeAllMenus}
                      >
                        O and M
                      </NavLink>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Mobile Products Dropdown */}
              <div className="pt-1">
                <button 
                  className="flex items-center justify-between w-full py-2 hover:text-blue-700 transition"
                  onClick={() => setIsMobileProductsOpen(!isMobileProductsOpen)}
                >
                  <span>Products</span>
                  <ChevronDown 
                    className={`w-4 h-4 ml-1 transition-transform duration-300 ${
                      isMobileProductsOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                
                <AnimatePresence>
                  {isMobileProductsOpen && (
                    <motion.div
                      className="overflow-hidden pl-4"
                      variants={mobileDropdownVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                    >
                      <NavLink 
                        to="/products/solar-products" 
                        className={mobileLinkClasses}
                        onClick={closeAllMenus}
                      >
                        Solar Products
                      </NavLink>
                      <NavLink 
                        to="/products/wind-products" 
                        className={mobileLinkClasses}
                        onClick={closeAllMenus}
                      >
                        Wind Products
                      </NavLink>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <NavLink 
                to="/contact" 
                className={mobileLinkClasses}
                onClick={closeAllMenus}
              >
                Contact Us
              </NavLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;

