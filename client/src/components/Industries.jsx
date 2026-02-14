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
        <Box sx={{ py: 4, bgcolor: 'secondary.main', color: 'white' }}>
            <Container maxWidth="lg">
                <Grid container spacing={4} alignItems="center" justifyContent="center">
                    {industries.map((item, index) => (
                        <Grid item xs={12} sm={4} key={index}>
                            <Stack direction="row" spacing={2} alignItems="center" justifyContent="center">
                                <Box sx={{ p: 1, bgcolor: 'rgba(255,255,255,0.2)', borderRadius: '50%' }}>
                                    {item.icon}
                                </Box>
                                <Typography variant="h5" fontWeight="bold">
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
