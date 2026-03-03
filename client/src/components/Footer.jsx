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
        bgcolor: '#05101a',
        color: 'white',
        py: 6,
        borderTop: '1px solid #1e293b'
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
              AVIKA <span style={{ color: '#ff6f00', fontSize: '0.8em' }}>AUTOINDUSTRIES</span>
            </Typography>
            <Typography variant="body2" color="grey.400">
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
              {['Home', 'About', 'Services', 'Products', 'Team', 'Contact'].map((item) => (
                <Link 
                  key={item} 
                  component="button"
                  variant="body2" 
                  color="grey.400" 
                  underline="hover"
                  onClick={() => document.getElementById(item.toLowerCase()).scrollIntoView({ behavior: 'smooth' })}
                  sx={{ textAlign: 'left' }}
                >
                  {item}
                </Link>
              ))}
            </Box>
          </Grid>

          <Grid item xs={12} md={4}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
              Headquarter Address
            </Typography>
            <Typography variant="body2" color="grey.400" paragraph>
              Plot No.74B, Street No.2C, Basai Chowk,<br />
              Gurugram, Haryana, 122001, India
            </Typography>
            <Typography variant="body2" color="grey.400">
              Phone: +91 9650415243, +91 8929415243
            </Typography>
            <Typography variant="body2" color="grey.400">
              Email: avikaautoindustries@gmail.com
            </Typography>
            <Typography variant="body2" color="grey.400" sx={{ mt: 1 }}>
              GSTIN: 06JBYPS7841K1ZE
            </Typography>
          </Grid>
        </Grid>
        
        <Box mt={5} pt={3} borderTop="1px solid #1e293b" textAlign="center">
            <Typography variant="body2" color="grey.500">
                &copy; {new Date().getFullYear()} Avika Auto Industries. All Rights Reserved.
            </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
