import React from 'react';
import { Box, Container, Typography, Card, CardContent, CardActionArea } from '@mui/material';
import PrecisionManufacturingIcon from '@mui/icons-material/PrecisionManufacturing';
import BuildIcon from '@mui/icons-material/Build';
import EngineeringIcon from '@mui/icons-material/Engineering';
import FactCheckIcon from '@mui/icons-material/FactCheck';
import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader';
import './Services.css';

const servicesList = [
  {
    title: 'Jig and Fixture',
    description: 'Manufacturing of high-precision Jigs and Fixtures for industrial applications.',
    icon: <PrecisionManufacturingIcon sx={{ fontSize: 50, color: 'secondary.main' }} />
  },
  {
    title: 'Die & Moulds',
    description: 'Expert manufacturing of Dies and Moulds to meet rigorous specifications.',
    icon: <BuildIcon sx={{ fontSize: 50, color: 'secondary.main' }} />
  },
  {
    title: 'Fabrication Works',
    description: 'Comprehensive fabrication services for custom metal structures.',
    icon: <EngineeringIcon sx={{ fontSize: 50, color: 'secondary.main' }} />
  },
  {
    title: 'Gauge VMC Work',
    description: 'Precision VMC machining and Gauge work for quality assurance.',
    icon: <FactCheckIcon sx={{ fontSize: 50, color: 'secondary.main' }} />
  }
];

const Services = () => {
    return (
        <Box id="services" sx={{ py: 6, bgcolor: 'background.default' }}>
            <Container maxWidth="lg">
                <SectionHeader 
                    label="OUR SERVICES" 
                    title="What We Provide" 
                />

                <Box 
                    sx={{ 
                        display: 'grid', 
                        gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(2, 1fr)' }, 
                        gap: 4 
                    }}
                >
                    {servicesList.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            style={{ height: '100%' }}
                        >
                            <Card 
                                elevation={0}
                                sx={{ 
                                    height: '100%', 
                                    bgcolor: '#132F4C', 
                                    color: 'white',
                                    transition: 'all 0.3s ease',
                                    borderRadius: 2,
                                    display: 'flex',
                                    flexDirection: 'column',
                                    border: '1px solid rgba(255,255,255,0.05)',
                                    '&:hover': {
                                        transform: 'translateY(-8px)',
                                        boxShadow: '0 12px 24px rgba(0,0,0,0.3)',
                                        bgcolor: '#173A5E',
                                        borderColor: 'secondary.main',
                                        borderBottom: '3px solid #ff6f00' // Moved hover style inline
                                    }
                                }}
                            >
                                <CardActionArea sx={{ height: '100%', p: 4 }}>
                                    <Box display="flex" flexDirection="column" alignItems="center" textAlign="center" height="100%">
                                        <Box 
                                            sx={{ 
                                                mb: 3, 
                                                p: 2, 
                                                bgcolor: 'rgba(255, 111, 0, 0.1)', 
                                                borderRadius: '12px',
                                                color: 'secondary.main',
                                                transition: 'all 0.3s ease'
                                            }}
                                            className="service-icon"
                                        >
                                            {service.icon}
                                        </Box>
                                        <Typography gutterBottom variant="h5" component="div" fontWeight="bold" sx={{ mb: 2 }}>
                                            {service.title}
                                        </Typography>
                                        <Typography variant="body1" color="text.secondary" sx={{ flexGrow: 1 }}>
                                            {service.description}
                                        </Typography>
                                    </Box>
                                </CardActionArea>
                            </Card>
                        </motion.div>
                    ))}
                </Box>
            </Container>
        </Box>
    );
};

export default Services;
