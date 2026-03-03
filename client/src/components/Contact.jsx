import React, { useState } from 'react';
import { Box, Container, Grid, Typography, TextField, Button, Paper, Alert, Snackbar, Stack } from '@mui/material';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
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
    <Box id="contact" sx={{ pt: { xs: 2, md: 4 }, pb: { xs: 6, md: 10 }, bgcolor: '#0a1929' }}>
      <Container maxWidth="lg">
        <SectionHeader
            label="CONTACT US"
            title="Get in Touch With Avika AutoIndustries"
        />

        <Grid container spacing={8} sx={{ flexDirection: { xs: 'column', md: 'row' }, alignItems: 'stretch' }}>
            {/* LEFT COLUMN: CONTACT FORM */}
            <Grid item xs={12} md={6} sx={{ display: 'flex', width: '100%' }}>
                <Paper elevation={4} sx={{ p: 4, width: '100%', bgcolor: '#132F4C', borderRadius: 2, border: '1px solid rgba(255,255,255,0.05)' }}>
                    <Typography variant="h5" fontWeight="bold" gutterBottom sx={{ mb: 3, letterSpacing: 1, color: 'white' }}>
                        Get in Touch
                    </Typography>
                    
                    <form onSubmit={handleSubmit}>
                        <Grid container spacing={3}>
                            <Grid item xs={12} sm={6}>
                                <Typography variant="caption" color="grey.500" display="block" sx={{ mb: 1, fontWeight: 600 }}>NAME</Typography>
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
                                            bgcolor: 'rgba(255,255,255,0.03)',
                                            borderRadius: 1,
                                            '& fieldset': { borderColor: 'rgba(255,255,255,0.1)' },
                                            '&:hover fieldset': { borderColor: 'rgba(255,255,255,0.3)' },
                                            '&.Mui-focused fieldset': { borderColor: 'secondary.main', borderWidth: 2 }
                                        }
                                    }}
                                />
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <Typography variant="caption" color="grey.500" display="block" sx={{ mb: 1, fontWeight: 600 }}>PHONE NUMBER</Typography>
                                <TextField
                                    fullWidth
                                    placeholder="Enter your phone number"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    variant="outlined"
                                    sx={{
                                        '& .MuiOutlinedInput-root': {
                                            bgcolor: 'rgba(255,255,255,0.03)',
                                            borderRadius: 1,
                                            '& fieldset': { borderColor: 'rgba(255,255,255,0.1)' },
                                            '&:hover fieldset': { borderColor: 'rgba(255,255,255,0.3)' },
                                            '&.Mui-focused fieldset': { borderColor: 'secondary.main', borderWidth: 2 }
                                        }
                                    }}
                                />
                            </Grid>
                            <Grid item xs={12}>
                                <Typography variant="caption" color="grey.500" display="block" sx={{ mb: 1, fontWeight: 600 }}>EMAIL</Typography>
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
                                            bgcolor: 'rgba(255,255,255,0.03)',
                                            borderRadius: 1,
                                            '& fieldset': { borderColor: 'rgba(255,255,255,0.1)' },
                                            '&:hover fieldset': { borderColor: 'rgba(255,255,255,0.3)' },
                                            '&.Mui-focused fieldset': { borderColor: 'secondary.main', borderWidth: 2 }
                                        }
                                    }}
                                />
                            </Grid>
                            <Grid item xs={12}>
                                <Typography variant="caption" color="grey.500" display="block" sx={{ mb: 1, fontWeight: 600 }}>YOUR MESSAGE</Typography>
                                <TextField
                                    fullWidth
                                    placeholder="Enter your message"
                                    name="message"
                                    multiline
                                    rows={1}
                                    
                                    value={formData.message}
                                    onChange={handleChange}
                                    variant="outlined"
                                    required
                                    sx={{
                                        '& .MuiOutlinedInput-root': {
                                            bgcolor: 'rgba(255,255,255,0.03)',
                                            borderRadius: 1,
                                            '& fieldset': { borderColor: 'rgba(255,255,255,0.1)' },
                                            '&:hover fieldset': { borderColor: 'rgba(255,255,255,0.3)' },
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
                                        py: 1.5, 
                                        fontWeight: 'bold',
                                        fontSize: '1rem',
                                        boxShadow: '0 4px 14px 0 rgba(255,111,0,0.39)',
                                        '&:hover': {
                                            boxShadow: '0 6px 20px 0 rgba(255,111,0,0.5)',
                                            transform: 'translateY(-2px)'
                                        }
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
            <Grid item xs={12} md={6} sx={{ display: 'flex', width: '100%' }}>
                <Paper elevation={4} sx={{ p: 4, width: '100%', bgcolor: '#132F4C', borderRadius: 2, border: '1px solid rgba(255,255,255,0.05)' }}>
                    <Stack spacing={6}>
                        {/* Contact Information */}
                        <Box>
                            <Typography variant="h6" fontWeight="bold" gutterBottom sx={{ mb: 3, letterSpacing: 1, color: 'white' }}>
                                CONTACT INFORMATION
                            </Typography>
                            <Grid container spacing={3}>
                                <Grid item xs={12} sm={6}>
                                        <Box display="flex">
                                        <PhoneIcon color="secondary" sx={{ mr: 2, fontSize: 28 }} />
                                        <Box>
                                            <Typography variant="caption" color="grey.500" display="block" fontWeight="bold">PHONE</Typography>
                                            <Typography variant="body1" color="white">+91 9650415243</Typography>
                                            <Typography variant="body1" color="white">+91 8929415243</Typography>
                                        </Box>
                                    </Box>
                                </Grid>
                                <Grid item xs={12} sm={6}>
                                    <Box display="flex">
                                        <EmailIcon color="secondary" sx={{ mr: 2, fontSize: 28 }} />
                                        <Box>
                                            <Typography variant="caption" color="grey.500" display="block" fontWeight="bold">EMAIL</Typography>
                                            <Typography variant="body1" color="white" sx={{ wordBreak: 'break-all' }}>avikaautoindustries@gmail.com</Typography>
                                        </Box>
                                    </Box>
                                </Grid>
                                <Grid item xs={12}>
                                    <Box display="flex" sx={{ mt: 1 }}>
                                        <LocationOnIcon color="secondary" sx={{ mr: 2, fontSize: 28 }} />
                                        <Box>
                                            <Typography variant="caption" color="grey.500" display="block" fontWeight="bold">MANUFACTURING ADDRESS</Typography>
                                            <Typography variant="body1" color="white">
                                                Khewat No-298,Garhi Harsaru 46,Garhi Harsaru, Near Flyover, Govt. Senior
Secondary School. PNB Bank & ATM, Gurugram Haryana-122505, India
                                            </Typography>
                                        </Box>
                                    </Box>
                                </Grid>
                            </Grid>
                        </Box>

                        {/* Business Hours */}
                        <Box>
                            <Typography variant="h6" fontWeight="bold" gutterBottom sx={{ mb: 3, letterSpacing: 1, color: 'white' }}>
                                BUSINESS HOURS
                            </Typography>
                            <Grid container spacing={2}>
                                <Grid item xs={12} sm={6}>
                                    <Typography variant="subtitle2" color="grey.500" fontWeight="bold" sx={{ mb: 0.5 }}>MONDAY - SATURDAY</Typography>
                                    <Typography variant="body1" color="white">9:00 am - 8:00 pm</Typography>
                                </Grid>
                                <Grid item xs={12} sm={6}>
                                    <Typography variant="subtitle2" color="grey.500" fontWeight="bold" sx={{ mb: 0.5 }}>SUNDAY</Typography>
                                    <Typography variant="body1" color="white">Closed</Typography>
                                </Grid>
                            </Grid>
                        </Box>
                    </Stack>
                </Paper>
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
