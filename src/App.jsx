import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import About from './pages/About';
import Contact from './pages/Contact';
import DocumentTitle from './components/DocumentTitle';
import Footer from './components/Footer';
import Home from './pages/Home';
import HgsWuye from './pages/HgsWuye';
import HgsLifeCamp from './pages/HgsLifeCamp';
import HgsDakibiyu from './pages/HgsDakibiyu';
import Projects from './pages/Projects';
import Navbar from './components/Navbar';
import NotFound from './pages/NotFound';
import OurApproach from './pages/OurApproach';
import ScrollToTop from './components/ScrollToTop';
import Services from './pages/Services';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <DocumentTitle />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/hgs-wuye" element={<HgsWuye />} />
          <Route path="/projects/hgs-life-camp" element={<HgsLifeCamp />} />
          <Route path="/projects/hgs-dakibiyu" element={<HgsDakibiyu />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/our-approach" element={<OurApproach />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;
