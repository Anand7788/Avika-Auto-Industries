import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Certifications from './components/Certifications';
import Services from './components/Services';
import Products from './components/Products';
import ManufaturingFacilities from './components/ManufaturingFacilities';
import Industries from './components/Industries';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import { Box } from '@mui/material';

function App() {
  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '100vh', overflowX: 'hidden' }}>
      <Navbar />
      <Hero />
      <About />
      <Certifications />
      <Services />
      <Products />
      <ManufaturingFacilities />
      <Industries />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </Box>
  );
}

export default App;
