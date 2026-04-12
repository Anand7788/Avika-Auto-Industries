import React from 'react';
import { Box, Container, Grid, Typography, Stack } from '@mui/material';
import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';
import FactoryIcon from '@mui/icons-material/Factory';
import EngineeringIcon from '@mui/icons-material/Engineering';
import './Industries.css';

const industries = [
    { name: 'Automotive', icon: <DirectionsCarIcon fontSize="large" /> },
    { name: 'Manufacturing', icon: <FactoryIcon fontSize="large" /> },
    { name: 'Engineering', icon: <EngineeringIcon fontSize="large" /> },
];

const Industries = () => {
    return (
        <Box sx={{ py: { xs: 4, md: 4 }, bgcolor: '#F1F5F9', borderTop: '1px solid #E2E8F0', borderBottom: '1px solid #E2E8F0' }}>
            <Container maxWidth="lg">
                <Grid container spacing={{ xs: 4, md: 4 }} alignItems="center" justifyContent="center">
                    {industries.map((item, index) => (
                        <Grid item xs={12} sm={4} md={4} key={index}>
                            <Stack 
                                direction={{ xs: 'column', md: 'row' }} 
                                spacing={{ xs: 2, md: 3 }} 
                                alignItems="center" 
                                justifyContent="center"
                            >
                                <Box sx={{ p: 2, bgcolor: '#FFFFFF', borderRadius: '50%', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
                                    {React.cloneElement(item.icon, { sx: { fontSize: { xs: 30, md: 40 }, color: '#ff6f00' } })}
                                </Box>
                                <Typography variant="h5" fontWeight="700" sx={{ fontSize: { xs: '0.85rem', md: '1.5rem' }, color: '#0F172A', textAlign: 'center' }}>
                                    {item.name}
                                </Typography>
                            </Stack>
                        </Grid>
                    ))}
                </Grid>
            </Container>
        </Box>
    );
};

export default Industries;
