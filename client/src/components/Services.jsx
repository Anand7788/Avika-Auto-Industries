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
    description: 'Custom-engineered jigs and fixtures designed to maximize manufacturing precision and operational efficiency.',
    icon: <PrecisionManufacturingIcon sx={{ fontSize: 50, color: '#ff7a00' }} />,
    image: '/Services_Images/jig-fixture.png'
  },
  {
    title: 'Die & Moulds',
    description: 'High-performance dies and molds developed for accuracy, durability, and consistent production output.',
    icon: <BuildIcon sx={{ fontSize: 50, color: '#ff7a00' }} />,
    image: '/Services_Images/Die-Moulds.webp'
  },
  {
    title: 'Fabrication Works',
    description: 'Comprehensive industrial fabrication services delivering structural strength and precision craftsmanship.',
    icon: <EngineeringIcon sx={{ fontSize: 50, color: '#ff7a00' }} />,
    image: '/Services_Images/Fabrication-Works.jpg'
  },
  {
    title: 'Gauge VMC Work',
    description: 'Advanced VMC machining and precision gauge solutions ensuring uncompromised dimensional accuracy.',
    icon: <FactCheckIcon sx={{ fontSize: 50, color: '#ff7a00' }} />,
    image: '/Services_Images/Gauge-VMC -Work.jpeg'
  }
];

const Services = () => {
    return (
        <Box id="services" sx={{ py: 12, bgcolor: 'background.default' }}>
            <Container maxWidth="lg">
                <SectionHeader 
                    label="OUR SERVICES" 
                    title="What We Provide" 
                />

                <Box 
                    sx={{ 
                        display: 'grid', 
                        gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(2, 1fr)' }, 
                        gap: '30px', 
                        mt: 4 
                    }}
                >
                    {servicesList.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            style={{ height: '100%', display: 'flex' }}
                        >
                            <Card 
                                elevation={0}
                                sx={{ 
                                    height: '100%', 
                                    width: '100%',
                                    bgcolor: '#ffffff', 
                                    transition: 'all 0.3s ease',
                                    borderRadius: '16px',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    border: '1px solid #E2E8F0',
                                    boxShadow: '0 10px 15px -3px rgba(0,0,0,0.02), 0 4px 6px -4px rgba(0,0,0,0.02)',
                                    overflow: 'hidden',
                                    '&:hover': {
                                        transform: 'translateY(-8px)',
                                        boxShadow: '0 20px 25px -5px rgba(0,0,0,0.05), 0 8px 10px -6px rgba(0,0,0,0.01)',
                                    }
                                }}
                            >
                                <CardActionArea disableRipple sx={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'stretch', justifyContent: 'flex-start' }}>
                                    
                                    {/* Top Image Section */}
                                    <Box 
                                        component="img"
                                        src={service.image}
                                        alt={service.title}
                                        loading="lazy"
                                        sx={{
                                            width: '100%',
                                            height: '220px',
                                            objectFit: 'cover',
                                            borderRadius: '16px 16px 0 0',
                                            display: 'block'
                                        }}
                                    />
                                    
                                    {/* Content Section Below Image */}
                                    <CardContent sx={{ p: '30px', flexGrow: 1, textAlign: 'left' }}>
                                        <Box display="flex" alignItems="center" mb={2}>
                                            <Box 
                                                sx={{ 
                                                    mr: 2, 
                                                    display: 'flex', 
                                                    alignItems: 'center', 
                                                    justifyContent: 'center' 
                                                }}
                                            >
                                                {service.icon}
                                            </Box>
                                            <Typography variant="h5" component="div" sx={{ color: '#0F172A', fontSize: '20px', fontWeight: 700, m: 0 }}>
                                                {service.title}
                                            </Typography>
                                        </Box>
                                        <Typography variant="body1" sx={{ color: '#64748B', fontSize: '15px', lineHeight: 1.6 }}>
                                            {service.description}
                                        </Typography>
                                    </CardContent>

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
