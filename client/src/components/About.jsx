import React from 'react';
import { Box, Container, Grid, Typography, Button, Paper } from '@mui/material';
import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader';
import './About.css';

const About = () => {
  return (
    <Box id="about" sx={{ py: 10, bgcolor: 'background.paper' }}>
      <Container maxWidth="lg">
        <Grid container spacing={6} alignItems="flex-start">
          <Grid item xs={12} md={6}>
            <SectionHeader 
                label="ABOUT US" 
                title="Precision Engineering & Custom Manufacturing Solutions" 
                center={false}
            />
            
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <Typography variant="body1" paragraph sx={{ fontSize: '1.1rem', lineHeight: 1.8, color: 'text.secondary', mb: 3 }}>
                Avika Auto Industries, established in 2023, is a growing manufacturing company specializing in precision engineering and customized industrial solutions. We provide high-quality Jig & Fixtures, Dies & Tools, VMC machining, and aluminum profile structure systems tailored to specific production requirements.
              </Typography>
              <Typography variant="body1" paragraph sx={{ fontSize: '1.1rem', lineHeight: 1.8, color: 'text.secondary', mb: 4 }}>
                Our team focuses on designing and manufacturing efficient production systems that improve workflow, accuracy, and productivity. We serve industries such as automotive, electronics, pharmaceutical, food processing, and logistics, delivering reliable solutions with a strong commitment to quality and customer satisfaction.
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
            <Grid container spacing={3}>
                {[
                    { title: "Who We Are", desc: "A skilled team of engineers dedicated to designing and manufacturing customized industrial systems." },
                    { title: "What We Do", desc: "We convert ideas into practical manufacturing solutions and precision components." },
                    { title: "How We Work", desc: "We collaborate closely with clients to understand requirements and deliver efficient, reliable solutions." }
                ].map((item, index) => (
                    <Grid item xs={12} key={index}>
                        <motion.div
                          initial={{ opacity: 0, x: 50 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.5, delay: index * 0.2 }}
                        >
                            <Paper 
                                elevation={0}
                                sx={{ 
                                    p: 3, 
                                    borderRadius: 3,
                                    border: '1px solid #E2E8F0',
                                    borderLeft: '4px solid #FF6F00',
                                    bgcolor: '#F8FAFC',
                                    boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)',
                                    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                                    '&:hover': { transform: 'translateX(10px)', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.05)' }
                                }}
                            >
                                <Typography variant="h6" fontWeight="bold" gutterBottom color="primary.main">
                                    {item.title}
                                </Typography>
                                <Typography variant="body2" color="text.secondary" lineHeight={1.6}>
                                    {item.desc}
                                </Typography>
                            </Paper>
                        </motion.div>
                    </Grid>
                ))}
            </Grid>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default About;
