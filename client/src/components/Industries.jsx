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
        <Box sx={{ py: { xs: 2, md: 4 }, bgcolor: 'secondary.main', color: 'white' }}>
            <Container maxWidth="lg">
                <Grid container spacing={{ xs: 8, md: 30 }} alignItems="center" justifyContent="center">
                    {industries.map((item, index) => (
                        <Grid item xs={4} sm={4} key={index}>
                            <Stack 
                                direction={{ xs: 'column', md: 'row' }} 
                                spacing={{ xs: 1, md: 2 }} 
                                alignItems="center" 
                                justifyContent="center"
                            >
                                <Box sx={{ p: 1, bgcolor: 'rgba(255,255,255,0.2)', borderRadius: '50%' }}>
                                    {React.cloneElement(item.icon, { fontSize: 'inherit', sx: { fontSize: { xs: 24, md: 35 } } })}
                                </Box>
                                <Typography variant="h5" fontWeight="bold" sx={{ fontSize: { xs: '0.75rem', md: '1.5rem' }, textAlign: 'center' }}>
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
