import React from 'react';
import { Box, Container, Grid, Typography, Link, IconButton, Stack } from '@mui/material';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import InstagramIcon from '@mui/icons-material/Instagram';
import './Footer.css';

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: '#F8FAFC',
        color: '#0F172A',
        py: 6,
        borderTop: '1px solid #E2E8F0'
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
              AVIKA <span style={{ color: '#ff6f00', fontSize: '0.8em' }}>AUTOINDUSTRIES</span>
            </Typography>
            <Typography variant="body2" color="#64748B">
              Precision Engineering Solutions for Industry.
              Delivering Quality & Innovation in Manufacturing.
            </Typography>
            <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
              <IconButton color="secondary" aria-label="facebook">
                <FacebookIcon />
              </IconButton>
              <IconButton color="secondary" aria-label="twitter">
                <TwitterIcon />
              </IconButton>
              <IconButton color="secondary" aria-label="linkedin">
                <LinkedInIcon />
              </IconButton>
            </Stack>
          </Grid>
          
          <Grid item xs={12} md={4}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
              Quick Links
            </Typography>
            <Box display="flex" flexDirection="column" gap={1}>
              {['Home', 'About', 'Services', 'Products', 'Contact'].map((item) => (
                <Link 
                  key={item} 
                  component="button"
                  variant="body2" 
                  color="#64748B" 
                  underline="hover"
                  onClick={() => document.getElementById(item.toLowerCase()).scrollIntoView({ behavior: 'smooth' })}
                  sx={{ textAlign: 'left', '&:hover': { color: '#ff6f00' } }}
                >
                  {item}
                </Link>
              ))}
            </Box>
          </Grid>

          <Grid item xs={12} md={4}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
              Registered Office Address
            </Typography>
            <Typography variant="body2" color="#64748B" paragraph>
              Plot No. 74B, Street No. 2C<br />
              Basai Enclave Part-I<br />
              Gurugram, Haryana, India
            </Typography>
            <Typography variant="body2" color="#64748B">
              Phone: +91 9650415243, +91 9718558836
            </Typography>
            <Typography variant="body2" color="#64748B">
              Email: avikaautoindustries@gmail.com
            </Typography>
            <Typography variant="body2" color="#64748B" sx={{ mt: 1 }}>
              GSTIN: 06JBYPS7841K1ZE
            </Typography>
          </Grid>
        </Grid>
        
        <Box mt={5} pt={3} borderTop="1px solid #E2E8F0" textAlign="center">
            <Typography variant="body2" color="#94A3B8">
                &copy; {new Date().getFullYear()} Avika Auto Industries. All Rights Reserved.
            </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
