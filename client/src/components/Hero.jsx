import React, { useState, useEffect } from 'react';
import { Box, Typography, Button, Container, Stack } from '@mui/material';
import { motion } from 'framer-motion';
import './Hero.css';

import hero1 from '../assets/hero/hero1.avif';
import hero2 from '../assets/hero/hero2.webp';
import hero3 from '../assets/hero/hero3.avif';
// import hero4 from '../assets/hero/hero4.avif';

const images = [hero1, hero2, hero3];

const Hero = () => {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImageIndex((prev) => (prev + 1) % images.length);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    const scrollToContact = () => {
        document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <Box 
            id="home"
            className="hero-section"
            sx={{
                height: '100vh',
                display: 'flex',
                alignItems: 'center',
                position: 'relative',
                pt: { xs: 8, md: 0 } // Offset for navbar on mobile, centered on desktop
            }}
        >
            {images.map((img, index) => (
                <div
                    key={index}
                    className={`hero-bg ${index === currentImageIndex ? 'active' : ''}`}
                    style={{ backgroundImage: `url(${img})` }}
                />
            ))}
            <div className="hero-overlay" />

            <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 10 }}>
                <Box sx={{ maxWidth: '850px', mx: 'auto', textAlign: { xs: 'center', md: 'left' } }}>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <Typography 
                            variant="h6" 
                            color="secondary"                            
                            gutterBottom 
                            sx={{ 
                                letterSpacing: '4px', 
                                fontWeight: 900, 
                                mb: 2,
                                fontSize: { xs: '0.9rem', md: '1.1rem' },
                                color: '#ff6f00',
                                textShadow: '0 2px 8px rgba(0,0,0,0.6)'
                            }}
                        >
                            AVIKA AUTO INDUSTRIES
                        </Typography>
                        <Typography 
                            variant="h1" 
                            component="h1" 
                            sx={{ 
                                mb: 3,
                                color: '#FFFFFF',
                                fontSize: { xs: '2.5rem', sm: '3.5rem', md: '4.5rem' },
                                fontWeight: 900,
                                textTransform: 'uppercase',
                                letterSpacing: '-1px',
                                lineHeight: { xs: 1.1, md: 1 },
                                textShadow: '0 2px 8px rgba(0,0,0,0.5)'
                            }}
                        >
                            Precision Engineering <span style={{ color: '#ff6f00' }}>Solutions</span>
                        </Typography>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <Typography 
                            variant="h5" 
                            sx={{ 
                                mb: 5, 
                                color: 'rgba(255,255,255,0.9)',
                                fontWeight: 500, 
                                fontStyle: 'italic',
                                fontSize: { xs: '1.1rem', md: '1.5rem' },
                                maxWidth: '700px',
                                mx: { xs: 'auto', md: 0 },
                                textShadow: '0 1px 6px rgba(0,0,0,0.5)'
                            }}
                        >
                            "A Complete House Of Mechanical Tools & Dies"
                        </Typography>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    >
                        <Stack 
                            direction={{ xs: 'column', sm: 'row' }} 
                            spacing={2} 
                            justifyContent={{ xs: 'center', md: 'flex-start' }}
                        >
                            <Button 
                                variant="contained" 
                                color="secondary" 
                                size="large"
                                onClick={scrollToContact}
                                sx={{ 
                                    py: 1.8, 
                                    px: 5, 
                                    fontSize: '1.1rem',
                                    fontWeight: 'bold',
                                    boxShadow: '0 8px 16px rgba(255,111,0,0.2)'
                                }}
                            >
                                Get A Quote
                            </Button>
                            <Button 
                                variant="outlined" 
                                size="large"
                                onClick={() => document.getElementById('about').scrollIntoView({ behavior: 'smooth' })}
                                sx={{ 
                                    py: 1.8, 
                                    px: 5, 
                                    fontSize: '1.1rem',
                                    fontWeight: 'bold',
                                    borderWidth: '2px',
                                    borderColor: 'rgba(255,255,255,0.8)',
                                    color: '#FFFFFF',
                                    backdropFilter: 'blur(4px)',
                                    '&:hover': {
                                        borderColor: '#FFFFFF',
                                        color: '#FFFFFF',
                                        bgcolor: 'rgba(255,255,255,0.15)'
                                    }
                                }}
                            >
                                Learn More
                            </Button>
                        </Stack>
                    </motion.div>
                </Box>
            </Container>
        </Box>
    );
};

export default Hero;
