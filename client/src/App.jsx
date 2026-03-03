import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Certifications from './components/Certifications';
import Services from './components/Services';
import Products from './components/Products';
import Industries from './components/Industries';
import Team from './components/Team';
import Contact from './components/Contact';
import Footer from './components/Footer';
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
      <Industries />
      <Team />
      <Contact />
      <Footer />
    </Box>
  );
}

export default App;
