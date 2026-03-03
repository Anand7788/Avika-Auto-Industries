import React, { useState, useEffect } from 'react';
import { Box, Container, Grid, Typography, Card, CardContent, CardMedia, useTheme, useMediaQuery, Fade } from '@mui/material';
import SectionHeader from './SectionHeader';
import './Team.css';
import chandanImg from '../assets/team/Chandan.jpeg';
import nishuImg from '../assets/team/nishu.jpg';

const teamMembers = [
  { name: 'Nishu Raj', role: 'Operations Head', image: nishuImg },
  { name: 'Chandan Kumar', role: 'Operator', image: chandanImg },
];

const Team = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    let interval;
    if (isMobile) {
      interval = setInterval(() => {
        setActiveIndex((prev) => (prev + 1) % teamMembers.length);
      }, 4000);
    }
    return () => clearInterval(interval);
  }, [isMobile]);

  return (
    <Box id="team" sx={{ pt: { xs: 6, md: 10 }, pb: { xs: 0, md: 2 }, bgcolor: 'background.default' }}>
      <Container maxWidth="lg">
        <SectionHeader 
            label="MEET OUR TEAM" 
            title="Where expertise meets precision and performance drives excellence."
        />

        <Grid container spacing={4} justifyContent="center" sx={{ minHeight: isMobile ? '400px' : 'auto' }}>
            {isMobile ? (
                <Fade in={true} timeout={800} key={activeIndex}>
                    <Grid item xs={12} sm={6} md={3}>
                        <Card 
                            sx={{ 
                                bgcolor: '#132F4C', 
                                height: '100%',
                                borderRadius: 2,
                                transition: 'all 0.5s ease',
                                border: '1px solid rgba(255,255,255,0.05)',
                                '&:hover': {
                                    transform: 'translateY(-8px)',
                                    boxShadow: '0 12px 24px rgba(0,0,0,0.3)',
                                }
                            }}
                        >
                            <CardMedia
                                component="img"
                                height="350"
                                image={teamMembers[activeIndex].image}
                                alt={teamMembers[activeIndex].name}
                                sx={{ objectFit: 'cover', objectPosition: 'top' }}
                            />
                            <CardContent sx={{ textAlign: 'center', p: 3 }}>
                                <Typography variant="h6" color="white" fontWeight="bold" gutterBottom>
                                    {teamMembers[activeIndex].name}
                                </Typography>
                                <Typography variant="body2" color="secondary" sx={{ textTransform: 'uppercase', letterSpacing: 1, fontWeight: 500 }}>
                                    {teamMembers[activeIndex].role}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                </Fade>
            ) : (
                teamMembers.map((member, index) => (
                    <Grid item xs={12} sm={6} md={3} key={index}>
                        <Card 
                            sx={{ 
                                bgcolor: '#132F4C', 
                                height: '100%',
                                borderRadius: 2,
                                transition: 'all 0.3s ease',
                                border: '1px solid rgba(255,255,255,0.05)',
                                '&:hover': {
                                    transform: 'translateY(-8px)',
                                    boxShadow: '0 12px 24px rgba(0,0,0,0.3)',
                                }
                            }}
                        >
                            <CardMedia
                                component="img"
                                height="320"
                                image={member.image}
                                alt={member.name}
                                sx={{ objectFit: 'cover', objectPosition: 'top' }}
                            />
                            <CardContent sx={{ textAlign: 'center', p: 3 }}>
                                <Typography variant="h6" color="white" fontWeight="bold" gutterBottom>
                                    {member.name}
                                </Typography>
                                <Typography variant="body2" color="secondary" sx={{ textTransform: 'uppercase', letterSpacing: 1, fontWeight: 500 }}>
                                    {member.role}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                ))
            )}
        </Grid>
      </Container>
    </Box>
  );
};


export default Team;
