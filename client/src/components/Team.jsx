import React from 'react';
import { Box, Container, Grid, Typography, Card, CardContent, CardMedia } from '@mui/material';
import SectionHeader from './SectionHeader';
import './Team.css';

const teamMembers = [
  { name: 'Nishu Raj', role: 'Contact Person', image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=2574&auto=format&fit=crop' },
  { name: 'Arjun Rawat', role: 'Contact Person', image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=2574&auto=format&fit=crop' },
];

const Team = () => {
  return (
    <Box id="team" sx={{ py: 10, bgcolor: 'background.default' }}>
      <Container maxWidth="lg">
        <SectionHeader 
            label="MEET OUR TEAM" 
            title="Experienced Professionals" 
        />

        <Grid container spacing={4}>
            {teamMembers.map((member, index) => (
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
            ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Team;
