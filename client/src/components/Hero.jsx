import React from 'react';
import { Box, Typography, Button, Container, Stack } from '@mui/material';
import { motion } from 'framer-motion';
import './Hero.css';

const Hero = () => {
    // Using a placeholder image for now, similar to an industrial factory
    const heroBg = "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2670&auto=format&fit=crop";

    const scrollToContact = () => {
        document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <Box 
            id="home"
            className="hero-section"
            sx={{
                backgroundImage: `linear-gradient(rgba(0,0,0,0.8), rgba(0,0,0,0.7)), url(${heroBg})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                height: '100vh',
                display: 'flex',
                alignItems: 'center',
                position: 'relative',
                pt: { xs: 8, md: 0 } // Offset for navbar on mobile, centered on desktop
            }}
        >
            <Container maxWidth="lg">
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
                                fontWeight: 'bold', 
                                mb: 2,
                                fontSize: { xs: '0.9rem', md: '1.1rem' }
                            }}
                        >
                            AVIKA AUTO INDUSTRIES
                        </Typography>
                        <Typography 
                            variant="h1" 
                            component="h1" 
                            color="white"
                            sx={{ 
                                mb: 3,
                                fontSize: { xs: '2.5rem', sm: '3.5rem', md: '4.5rem' },
                                fontWeight: 900,
                                textTransform: 'uppercase',
                                letterSpacing: '-1px',
                                lineHeight: { xs: 1.1, md: 1 }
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
                            color="grey.300"
                            sx={{ 
                                mb: 5, 
                                fontWeight: 300, 
                                fontStyle: 'italic',
                                fontSize: { xs: '1.1rem', md: '1.5rem' },
                                maxWidth: '700px',
                                mx: { xs: 'auto', md: 0 }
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
                                    boxShadow: '0 8px 16px rgba(255,111,0,0.3)'
                                }}
                            >
                                Get A Quote
                            </Button>
                            <Button 
                                variant="outlined" 
                                color="inherit" 
                                size="large"
                                onClick={() => document.getElementById('about').scrollIntoView({ behavior: 'smooth' })}
                                sx={{ 
                                    py: 1.8, 
                                    px: 5, 
                                    fontSize: '1.1rem',
                                    fontWeight: 'bold',
                                    borderColor: 'rgba(255,255,255,0.3)',
                                    color: 'white',
                                    backdropFilter: 'blur(4px)',
                                    '&:hover': {
                                        borderColor: '#ff6f00',
                                        color: '#ff6f00',
                                        bgcolor: 'rgba(255,111,0,0.05)'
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
