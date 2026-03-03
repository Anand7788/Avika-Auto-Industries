import React from 'react';
import { Box, Container, Typography, Card, CardContent, Button, useTheme, Divider } from '@mui/material';
import { motion } from 'framer-motion';
import VerifiedIcon from '@mui/icons-material/Verified';
import BusinessIcon from '@mui/icons-material/Business';
import DescriptionIcon from '@mui/icons-material/Description';

const certificates = [
  {
    title: 'ISO 9001:2015 CERTIFIED',
    description: 'International quality management certification ensuring high manufacturing standards.',
    icon: <VerifiedIcon sx={{ fontSize: '42px', color: '#ff7a00', mb: '16px' }} />,
    link: '/certificates/ISO_9001_Certificate.pdf'
  },
  {
    title: 'MSME / UDYAM REGISTRATION',
    description: 'Government of India registered Micro Manufacturing Enterprise.',
    subText: 'Govt. of India Certified',
    icon: <BusinessIcon sx={{ fontSize: '42px', color: '#ff7a00', mb: '16px' }} />,
    link: '/certificates/Print _ Udyam_Registration_Certificate.pdf'
  },
  {
    title: 'BUSINESS REGISTRATION',
    description: 'Official company registration and compliance documentation.',
    icon: <DescriptionIcon sx={{ fontSize: '42px', color: '#ff7a00', mb: '16px' }} />,
    link: '/certificates/Registration Certificate.pdf'
  }
];

const Certifications = () => {
  const theme = useTheme();

  return (
    <Box 
      id="certifications" 
      sx={{ 
        py: '110px',
        position: 'relative',
        backgroundImage: `url('/certificates/Background_Images/gov-bg.webp')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        backgroundRepeat: 'no-repeat',
        '&::before': {
          content: '""',
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(rgba(5, 20, 40, 0.92), rgba(5, 20, 40, 0.96))',
          backdropFilter: 'blur(6px)',
          zIndex: 0
        }
      }}
    >
      <Container maxWidth="lg" className="section-content" sx={{ position: 'relative', zIndex: 1 }}>
        <Box textAlign="center" mb='40px'>
            <Typography 
                variant="subtitle2" 
                color="#ff7a00" 
                sx={{ letterSpacing: '2px', fontWeight: 'bold', mb: 2, textTransform: 'uppercase' }}
            >
                OUR CERTIFICATIONS
            </Typography>
            <Typography variant="h3" color="#ffffff" sx={{ fontWeight: 700, mb: '10px' }}>
                Certifications & Registrations
            </Typography>
            <Divider sx={{ width: '60px', height: '3px', bgcolor: '#ff7a00', mx: 'auto', mt: 2, mb: 1.5 }} />
            <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.75)', fontSize: '16px', mt: '10px' }}>
                Trusted & Government Recognized Manufacturing Partner
            </Typography>
        </Box>

        <Box 
          sx={{ 
            display: 'grid', 
            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(3, 1fr)' }, 
            gap: '32px', 
            mt: 4 
          }}
        >
          {certificates.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              style={{ display: 'flex', width: '100%', height: '100%' }}
            >
              <Card 
                sx={{ 
                  bgcolor: 'rgba(20, 45, 70, 0.95)', 
                  border: '1px solid rgba(255,255,255,0.05)',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.45)',
                  backdropFilter: 'blur(10px)',
                  width: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  textAlign: 'center',
                  borderRadius: '16px',
                  p: '32px',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                      transform: 'translateY(-6px)',
                      boxShadow: '0 35px 60px rgba(0,0,0,0.6)'
                  }
                }}
              >
                <CardContent sx={{ flexGrow: 1, p: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                  {cert.icon}
                  <Typography variant="h6" color="white" sx={{ fontSize: '20px', fontWeight: 600, letterSpacing: '0.5px', mb: 1 }}>
                      {cert.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.75)', lineHeight: 1.6, mb: cert.subText ? 1 : '20px', flexGrow: 1 }}>
                      {cert.description}
                  </Typography>
                  {cert.subText && (
                      <Typography variant="caption" sx={{ color: '#ff7a00', fontWeight: 600, mb: '20px', display: 'block' }}>
                          {cert.subText}
                      </Typography>
                  )}
                  <Button 
                      variant="contained" 
                      fullWidth
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      sx={{ 
                          height: '48px',
                          fontWeight: 'bold',
                          textTransform: 'none',
                          fontSize: '1rem',
                          mt: 'auto',
                          bgcolor: '#ff7a00',
                          color: 'white',
                          borderRadius: '8px',
                          boxShadow: '0 10px 25px rgba(255,122,0,0.4)',
                          transition: 'all 0.3s ease',
                          '&:hover': {
                              bgcolor: '#ff8c1a',
                              boxShadow: '0 15px 35px rgba(255,122,0,0.6)',
                          }
                      }}
                  >
                      View Certificate
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default Certifications;
