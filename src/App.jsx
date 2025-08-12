import { Routes, Route, useLocation } from "react-router-dom";

import { AnimatePresence } from "framer-motion";
import TopperBar from "./components/TopperBar";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
// import Portfolio from "./pages/Portfolio";
import SolarProducts from"./pages/products/SolarProducts";
import WindProducts from "./pages/products/WindProducts";

import RemoteMonitoring from './pages/solutions/RemoteMonitoring';
import SolarRooftop from './pages/solutions/SolarRooftop';
import OandM from './pages/solutions/OandM';
import Footer from "./components/Footer";
import FounderPage from "./pages/FounderPage";


function App() {
  const location = useLocation();

  return (
    <div className="flex flex-col min-h-screen">
      {/* TopperBar - Static at the very top */}
      <TopperBar/>
      
      {/* Navbar - Immediately follows TopperBar */}
      <Navbar/>

      
      {/* Page content with animations */}
      <main className="flex-grow"> {/* flex-grow takes remaining space */}
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
             <Route path="/founderpage" element={<FounderPage/>} />
            {/* <Route path="/portfolio" element={<Portfolio />} /> */}
            <Route path="/products/solar-products" element={<SolarProducts/>}/>
            <Route path="/products/wind-products" element={<WindProducts/>}/>
              <Route path="/solutions/remote-monitoring" element={<RemoteMonitoring />} />
             <Route path="/solutions/solar-rooftop" element={<SolarRooftop />} />
             <Route path="/solutions/o-and-m" element={<OandM />} />

          </Routes>
        </AnimatePresence>
      </main>
       {/* Add the footer at the bottom */}
      <Footer />
    </div>
  );
}

export default App;



