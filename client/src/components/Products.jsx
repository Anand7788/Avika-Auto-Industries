import React from 'react';
import { Box, Container, Typography, Card, CardContent, CardMedia, CardActionArea } from '@mui/material';
import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader';
import './Products.css';

const productsList = [
  {
    title: 'Automotive Parts',
    image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?q=80&w=800&h=600&auto=format&fit=crop', // Engine/Mechanic
  },
  {
    title: 'Precision Components',
    image: 'https://plus.unsplash.com/premium_photo-1675501130395-918a3b8e1391?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8YXV0byUyMGluZGVzdHJpZXMlMjBQcmVjaXNpb24lMjBDb21wb25lbnRzJTIwaW1hZ2VzfGVufDB8fDB8fHww?q=80&w=800&h=600&auto=format&fit=cro', // Metal parts closeup
  },
  {
    title: 'Sheet Metal Fabrications',
    image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=800&h=600&auto=format&fit=crop', // Welding/Sparks
  },
  {
    title: 'Industrial Assemblies',
    image: 'https://images.unsplash.com/photo-1615746363486-92cd8c5e0a90?q=80&w=1173&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?q=80&w=800&h=600&auto=format&fit=crop', // Robotics/Tech
  }
];

const Products = () => {
    return (
        <Box id="products" sx={{ py: 8, bgcolor: 'background.paper' }}>
            <Container maxWidth="xl"> 
                <SectionHeader 
                    label="OUR PRODUCTS" 
                    title="Precision Engineering Excellence" 
                />

                <Box 
                    sx={{ 
                        display: 'grid', 
                        gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(4, 1fr)' },
                        gap: 4 
                    }}
                >
                    {productsList.map((product, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                            style={{ height: '100%' }}
                        >
                            <Card 
                                sx={{ 
                                    bgcolor: '#132F4C', 
                                    height: '100%',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    borderRadius: 2,
                                    overflow: 'hidden',
                                    transition: 'all 0.3s ease',
                                    border: '1px solid rgba(255,255,255,0.05)',
                                    '&:hover': {
                                        transform: 'translateY(-8px)',
                                        boxShadow: '0 12px 24px rgba(0,0,0,0.3)',
                                        '& .MuiCardMedia-root': {
                                            transform: 'scale(1.05)'
                                        }
                                    }
                                }}
                            >
                                <Box sx={{ overflow: 'hidden', height: 240 }}>
                                    <CardMedia
                                        component="img"
                                        height="240"
                                        image={product.image}
                                        alt={product.title}
                                        sx={{ 
                                            transition: 'transform 0.5s ease',
                                            objectFit: 'cover'
                                        }}
                                    />
                                </Box>
                                <CardContent sx={{ textAlign: 'center', flexGrow: 1, p: 3 }}>
                                    <Typography variant="h6" fontWeight="bold" color="white" sx={{ fontSize: '1.1rem' }}>
                                        {product.title}
                                    </Typography>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </Box>
            </Container>
        </Box>
    );
};

export default Products;
