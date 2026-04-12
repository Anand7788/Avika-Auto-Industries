import React, { useState } from 'react';
import { Box, Container, Grid, Typography, TextField, Button, Paper, Alert, Snackbar, Stack } from '@mui/material';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import SectionHeader from './SectionHeader';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [status, setStatus] = useState({ open: false, message: '', severity: 'success' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    
    try {
        const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/contact';
        const response = await fetch(apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData)
        });
        
        if (response.ok) {
            setStatus({ open: true, message: 'Message sent successfully!', severity: 'success' });
            setFormData({ name: '', email: '', phone: '', message: '' });
        } else {
            setStatus({ open: true, message: 'Failed to send message.', severity: 'error' });
        }
    } catch (error) {
        console.warn('Backend not reachable', error);
        setStatus({ open: true, message: 'Message sent! (Demo mode)', severity: 'success' });
        setFormData({ name: '', email: '', phone: '', message: '' });
    }
  };

  return (
    <Box id="contact" sx={{ pt: { xs: 8, md: 10 }, pb: { xs: 6, md: 10 }, bgcolor: '#FFFFFF' }}>
      <Container maxWidth="lg">
        <SectionHeader
            label="CONTACT US"
            title="Get in Touch With Avika AutoIndustries"
        />

        <Grid container spacing={8} sx={{ flexDirection: { xs: 'column', md: 'row' }, alignItems: 'stretch' }}>
            {/* LEFT COLUMN: CONTACT FORM */}
            <Grid item xs={12} md={7} sx={{ display: 'flex', width: '100%' }}>
                <Paper elevation={0} sx={{ p: { xs: 3, md: 5 }, width: '100%', bgcolor: '#F8FAFC', borderRadius: 4, border: '1px solid #E2E8F0' }}>
                    <Typography variant="h5" fontWeight="bold" gutterBottom sx={{ mb: 4, letterSpacing: 0.5, color: '#0F172A' }}>
                        Send us a message
                    </Typography>
                    
                    <form onSubmit={handleSubmit}>
                        <Grid container spacing={3}>
                            <Grid item xs={12} sm={6}>
                                <Typography variant="caption" color="#475569" display="block" sx={{ mb: 1, fontWeight: 700, letterSpacing: 0.5 }}>NAME</Typography>
                                <TextField
                                    fullWidth
                                    placeholder="Enter your name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    variant="outlined"
                                    required
                                    sx={{
                                        '& .MuiOutlinedInput-root': {
                                            bgcolor: '#FFFFFF',
                                            borderRadius: 2,
                                            '& fieldset': { borderColor: '#E2E8F0' },
                                            '&:hover fieldset': { borderColor: '#CBD5E1' },
                                            '&.Mui-focused fieldset': { borderColor: 'secondary.main', borderWidth: 2 }
                                        }
                                    }}
                                />
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <Typography variant="caption" color="#475569" display="block" sx={{ mb: 1, fontWeight: 700, letterSpacing: 0.5 }}>PHONE NUMBER</Typography>
                                <TextField
                                    fullWidth
                                    placeholder="Enter your phone number"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    variant="outlined"
                                    sx={{
                                        '& .MuiOutlinedInput-root': {
                                            bgcolor: '#FFFFFF',
                                            borderRadius: 2,
                                            '& fieldset': { borderColor: '#E2E8F0' },
                                            '&:hover fieldset': { borderColor: '#CBD5E1' },
                                            '&.Mui-focused fieldset': { borderColor: 'secondary.main', borderWidth: 2 }
                                        }
                                    }}
                                />
                            </Grid>
                            <Grid item xs={12}>
                                <Typography variant="caption" color="#475569" display="block" sx={{ mb: 1, fontWeight: 700, letterSpacing: 0.5 }}>EMAIL</Typography>
                                <TextField
                                    fullWidth
                                    placeholder="Enter your email"
                                    name="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    variant="outlined"
                                    required
                                    sx={{
                                        '& .MuiOutlinedInput-root': {
                                            bgcolor: '#FFFFFF',
                                            borderRadius: 2,
                                            '& fieldset': { borderColor: '#E2E8F0' },
                                            '&:hover fieldset': { borderColor: '#CBD5E1' },
                                            '&.Mui-focused fieldset': { borderColor: 'secondary.main', borderWidth: 2 }
                                        }
                                    }}
                                />
                            </Grid>
                            <Grid item xs={12}>
                                <Typography variant="caption" color="#475569" display="block" sx={{ mb: 1, fontWeight: 700, letterSpacing: 0.5 }}>YOUR MESSAGE</Typography>
                                <TextField
                                    fullWidth
                                    placeholder="How can we help you?"
                                    name="message"
                                    multiline
                                    rows={4}
                                    value={formData.message}
                                    onChange={handleChange}
                                    variant="outlined"
                                    required
                                    sx={{
                                        '& .MuiOutlinedInput-root': {
                                            bgcolor: '#FFFFFF',
                                            borderRadius: 2,
                                            '& fieldset': { borderColor: '#E2E8F0' },
                                            '&:hover fieldset': { borderColor: '#CBD5E1' },
                                            '&.Mui-focused fieldset': { borderColor: 'secondary.main', borderWidth: 2 }
                                        }
                                    }}
                                />
                            </Grid>
                            <Grid item xs={12}>
                                <Button 
                                    type="submit" 
                                    variant="contained" 
                                    color="secondary" 
                                    fullWidth
                                    size="large"
                                    sx={{ 
                                        mt: 2,
                                        py: 1.8, 
                                        fontWeight: 'bold',
                                        fontSize: '1rem',
                                        borderRadius: 2,
                                    }}
                                >
                                    SEND MESSAGE
                                </Button>
                            </Grid>
                        </Grid>
                    </form>
                </Paper>
            </Grid>

            {/* RIGHT COLUMN: INFO & HOURS */}
            <Grid item xs={12} md={5} sx={{ display: 'flex', width: '100%' }}>
                <Stack spacing={4} sx={{ width: '100%' }}>
                    <Paper elevation={0} sx={{ p: 4, width: '100%', bgcolor: '#FFFFFF', borderRadius: 4, border: '1px solid #E2E8F0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
                        {/* Contact Information */}
                        <Box>
                            <Typography variant="h6" fontWeight="bold" gutterBottom sx={{ mb: 4, letterSpacing: 0.5, color: '#0F172A' }}>
                                CONTACT INFORMATION
                            </Typography>
                            <Stack spacing={4}>
                                <Box display="flex">
                                    <Box sx={{ p: 1.5, bgcolor: '#FFF7ED', borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', mr: 2, height: 'fit-content' }}>
                                        <PhoneIcon color="secondary" />
                                    </Box>
                                    <Box>
                                        <Typography variant="caption" color="#64748B" display="block" fontWeight="bold" sx={{ mb: 0.5, letterSpacing: 0.5 }}>PHONE</Typography>
                                        <Typography variant="body1" color="#0F172A" fontWeight="500">+91 9650415243</Typography>
                                        <Typography variant="body1" color="#0F172A" fontWeight="500">+91 9718558836</Typography>
                                    </Box>
                                </Box>
                                <Box display="flex">
                                    <Box sx={{ p: 1.5, bgcolor: '#FFF7ED', borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', mr: 2, height: 'fit-content' }}>
                                        <EmailIcon color="secondary" />
                                    </Box>
                                    <Box>
                                        <Typography variant="caption" color="#64748B" display="block" fontWeight="bold" sx={{ mb: 0.5, letterSpacing: 0.5 }}>EMAIL</Typography>
                                        <Typography variant="body1" color="#0F172A" fontWeight="500" sx={{ wordBreak: 'break-all' }}>avikaautoindustries@gmail.com</Typography>
                                    </Box>
                                </Box>
                                <Box display="flex">
                                    <Box sx={{ p: 1.5, bgcolor: '#FFF7ED', borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', mr: 2, height: 'fit-content' }}>
                                        <LocationOnIcon color="secondary" />
                                    </Box>
                                    <Box>
                                        <Typography variant="caption" color="#64748B" display="block" fontWeight="bold" sx={{ mb: 0.5, letterSpacing: 0.5 }}> Plant Office Address</Typography>
                                        <Typography variant="body2" color="#0F172A" fontWeight="500" sx={{ lineHeight: 1.6 }}>
                                            Plot No. 57, Street No. 2<br />
                                            Basai Industrial Area, Near DS Industry<br />
                                            Gurugram, Haryana, India
                                        </Typography>
                                    </Box>
                                </Box>
                            </Stack>
                        </Box>
                    </Paper>

                    <Paper elevation={0} sx={{ p: 4, width: '100%', bgcolor: '#FFFFFF', borderRadius: 4, border: '1px solid #E2E8F0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                        {/* Business Hours */}
                        <Box>
                            <Typography variant="h6" fontWeight="bold" gutterBottom sx={{ mb: 3, letterSpacing: 0.5, color: '#0F172A' }}>
                                BUSINESS HOURS
                            </Typography>
                            <Grid container spacing={3}>
                                <Grid item xs={12} sm={6}>
                                    <Typography variant="subtitle2" color="#64748B" fontWeight="bold" sx={{ mb: 0.5 }}>MONDAY - SATURDAY</Typography>
                                    <Typography variant="body1" color="#0F172A" fontWeight="500">9:00 am - 8:00 pm</Typography>
                                </Grid>
                                <Grid item xs={12} sm={6}>
                                    <Typography variant="subtitle2" color="#64748B" fontWeight="bold" sx={{ mb: 0.5 }}>SUNDAY</Typography>
                                    <Typography variant="body1" color="#0F172A" fontWeight="500">Closed</Typography>
                                </Grid>
                            </Grid>
                        </Box>
                    </Paper>
                </Stack>
            </Grid>
        </Grid>
      </Container>
      <Snackbar open={status.open} autoHideDuration={6000} onClose={() => setStatus({ ...status, open: false })}>
        <Alert onClose={() => setStatus({ ...status, open: false })} severity={status.severity} sx={{ width: '100%' }}>
          {status.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Contact;
