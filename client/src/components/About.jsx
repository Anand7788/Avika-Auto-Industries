import React from 'react';
import { Box, Container, Grid, Typography, Button, Paper } from '@mui/material';
import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader';
import './About.css';

const About = () => {
  return (
    <Box id="about" sx={{ py: 10, bgcolor: 'background.paper' }}>
      <Container maxWidth="lg">
        <Grid container spacing={8} alignItems="center">
          <Grid item xs={12} md={6}>
            <SectionHeader 
                label="ABOUT US" 
                title="Delivering Quality & Innovation in Manufacturing" 
                center={false}
            />
            
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <Typography variant="body1" paragraph sx={{ fontSize: '1.1rem', lineHeight: 1.8, color: 'text.secondary', mb: 3 }}>
                We are <strong>Avika Auto Industries</strong>, a leading provider of precision engineering and custom manufacturing solutions. 
                With over a decade of experience, we translate complex designs into high-quality physical components.
              </Typography>
              <Typography variant="body1" paragraph sx={{ fontSize: '1.1rem', lineHeight: 1.8, color: 'text.secondary', mb: 4 }}>
                Committed to excellence and customer satisfaction, our state-of-the-art facility is equipped to handle 
                projects of any scale, ensuring timely delivery and superior precision.
              </Typography>
              
              <Button 
                variant="outlined" 
                color="secondary" 
                size="large"
                href="#contact"
                sx={{ 
                    borderWidth: 2, 
                    px: 4, 
                    py: 1.5,
                    fontWeight: 600,
                    '&:hover': { borderWidth: 2 }
                }}
              >
                Contact Us
              </Button>
            </motion.div>
          </Grid>
          
          <Grid item xs={12} md={6}>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <Paper 
                elevation={6}
                sx={{ 
                  borderRadius: 2, 
                  overflow: 'hidden', 
                  height: '100px',
                  backgroundImage: 'url(https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?q=80&w=2574&auto=format&fit=crop)',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  position: 'relative'
                }}
              >
                 <Box sx={{ 
                     position: 'absolute', 
                     top: 0, left: 0, right: 0, bottom: 0, 
                     bgcolor: 'rgba(0,0,0,0.2)' 
                 }} />
              </Paper>
            </motion.div>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default About;
