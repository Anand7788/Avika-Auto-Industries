import React from 'react';
import { Box, Container, Typography, Card, CardContent, CardMedia, CardActionArea } from '@mui/material';
import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader';
import './Products.css';

const productsList = [
  {
    title: 'Automotive Parts',
    description: 'Precision-engineered automotive parts designed for durability, performance, and long service life.',
    image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?q=80&w=800&h=600&auto=format&fit=crop', // Engine/Mechanic
  },
  {
    title: 'Precision Components',
    description: 'High-accuracy machined components built to deliver consistent performance in demanding environments.',
    image: 'https://plus.unsplash.com/premium_photo-1675501130395-918a3b8e1391?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8YXV0byUyMGluZGVzdHJpZXMlMjBQcmVjaXNpb24lMjBDb21wb25lbnRzJTIwaW1hZ2VzfGVufDB8fDB8fHww?q=80&w=800&h=600&auto=format&fit=cro', // Metal parts closeup
  },
  {
    title: 'Sheet Metal Fabrications',
    description: 'Engineered sheet metal components manufactured with precision and structural integrity.',
    image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=800&h=600&auto=format&fit=crop', // Welding/Sparks
  },
  {
    title: 'Industrial Assemblies',
    description: 'Integrated industrial assemblies designed to optimize performance and streamline production systems.',
    image: 'https://images.unsplash.com/photo-1615746363486-92cd8c5e0a90?q=80&w=1173&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?q=80&w=800&h=600&auto=format&fit=crop', // Robotics/Tech
  }
];

const Products = () => {
    return (
        <Box id="products" sx={{ py: 12, bgcolor: 'background.paper' }}>
            <Container maxWidth="lg"> 
                <SectionHeader 
                    label="OUR PRODUCTS" 
                    title="Precision Engineering Excellence" 
                />

                <Box 
                    sx={{ 
                        display: 'grid', 
                        gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(2, 1fr)' },
                        gap: '30px',
                        mt: 4 
                    }}
                >
                    {productsList.map((product, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            style={{ height: '100%', display: 'flex' }}
                        >
                            <Card 
                                elevation={0}
                                sx={{ 
                                    height: '100%',
                                    width: '100%',
                                    bgcolor: '#102c44', 
                                    color: 'white',
                                    transition: 'all 0.3s ease',
                                    borderRadius: '14px',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    border: '1px solid rgba(255,255,255,0.05)',
                                    boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
                                    overflow: 'hidden',
                                    '&:hover': {
                                        transform: 'translateY(-8px)',
                                        '& .MuiCardMedia-root': {
                                            transform: 'scale(1.05)'
                                        }
                                    }
                                }}
                            >
                                <CardActionArea disableRipple sx={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'stretch', justifyContent: 'flex-start' }}>
                                    
                                    {/* Top Image Section */}
                                    <Box sx={{ overflow: 'hidden', height: 220, flexShrink: 0 }}>
                                        <CardMedia
                                            component="img"
                                            height="220"
                                            image={product.image}
                                            alt={product.title}
                                            loading="lazy"
                                            sx={{ 
                                                width: '100%',
                                                height: '220px',
                                                transition: 'transform 0.5s ease',
                                                objectFit: 'cover',
                                                borderRadius: '14px 14px 0 0',
                                                display: 'block'
                                            }}
                                        />
                                    </Box>

                                    {/* Content Section Below Image */}
                                    <CardContent sx={{ p: '25px 30px', flexGrow: 1, textAlign: 'left' }}>
                                        <Typography variant="h5" component="div" sx={{ color: '#ffffff', fontSize: '20px', fontWeight: 600, mb: '10px' }}>
                                            {product.title}
                                        </Typography>
                                        <Typography variant="body1" sx={{ color: '#cbd5e1', fontSize: '14px', lineHeight: 1.6 }}>
                                            {product.description}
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

export default Products;
