import React, { useState, useEffect } from 'react';
import { AppBar, Toolbar, Typography, Button, Box, IconButton, Drawer, List, ListItem, ListItemText, useTheme, useMediaQuery, Container } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import './Navbar.css';

const navItems = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Services', id: 'services' },
  { label: 'Products', id: 'products' },
  { label: 'Team', id: 'team' },
  { label: 'Contact', id: 'contact' },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const scrollToSection = (id) => {
    if (mobileOpen) setMobileOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const drawer = (
    <Box onClick={handleDrawerToggle} sx={{ textAlign: 'center', bgcolor: 'background.paper', height: '100%' }}>
      <Typography variant="h6" sx={{ my: 2, color: 'primary.main', fontWeight: 'bold' }}>
        AVIKA
      </Typography>
      <List>
        {navItems.map((item) => (
          <ListItem key={item.id} disablePadding>
            <Button 
              onClick={() => scrollToSection(item.id)}
              sx={{ textAlign: 'center', width: '100%', color: 'text.primary' }}
            >
              <ListItemText primary={item.label} />
            </Button>
          </ListItem>
        ))}
        <ListItem disablePadding sx={{ justifyContent: 'center', mt: 2 }}>
           <Button 
            variant="contained" 
            color="secondary"
            onClick={() => scrollToSection('contact')}
           >
             Contact Us
           </Button>
        </ListItem>
      </List>
    </Box>
  );

  return (
    <AppBar 
      component="nav" 
      position="fixed" 
      color="transparent" 
      elevation={scrolled ? 1 : 0} // Subtle shadow on scroll
      className={`navbar ${scrolled ? 'scrolled' : ''}`}
      sx={{ 
        bgcolor: scrolled ? 'rgba(10, 25, 41, 0.95)' : 'transparent', // Glassmorphism-ish
        backdropFilter: scrolled ? 'blur(10px)' : 'none',
        transition: 'all 0.3s ease',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.05)' : 'none',
        py: scrolled ? 0.5 : 1
      }}
    >
      <Container maxWidth="xl">
        <Toolbar disableGutters sx={{ justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Typography
              variant="h5"
              noWrap
              component="div"
              onClick={() => scrollToSection('home')}
              sx={{ 
                mr: 2, 
                display: 'flex', 
                fontWeight: 800, 
                fontStyle: 'italic',
                color: 'text.primary',
                cursor: 'pointer',
                letterSpacing: '1px'
              }}
            >
              <Box component="img" src="/logo_uploaded.jpg" alt="Avika Logo" sx={{ height: 50, mr: 1.5, borderRadius: '50%' }} />
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Typography variant="h5" sx={{ fontWeight: 800, letterSpacing: '1px', color: theme.palette.text.primary, lineHeight: 1, display: { xs: 'none', sm: 'block' }, mr: 1 }}>
                  AVIKA
                </Typography>
                <Typography component="span" sx={{ color: theme.palette.secondary.main, fontSize: '0.85rem', fontWeight: 600, letterSpacing: '1px', display: { xs: 'none', sm: 'block' } }}>
                  AUTO INDUSTRIES
                </Typography>
              </Box>
            </Typography>
          </Box>

          {isMobile ? (
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerToggle}
            >
              <MenuIcon />
            </IconButton>
          ) : (
            <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
              {navItems.map((item) => (
                <Button 
                  key={item.id} 
                  onClick={() => scrollToSection(item.id)}
                  sx={{ 
                      color: 'text.primary', 
                      fontWeight: 500,
                      mx: 0.5,
                      '&:hover': {
                          color: 'secondary.main',
                          bgcolor: 'rgba(255,111,0,0.08)'
                      }
                  }}
                >
                  {item.label}
                </Button>
              ))}
              <Button 
                variant="contained" 
                color="secondary"
                onClick={() => scrollToSection('contact')}
                sx={{ 
                    ml: 3, 
                    fontWeight: 700, 
                    px: 3,
                    borderRadius: '50px', // Pill shape
                    boxShadow: '0 4px 14px 0 rgba(255,111,0,0.39)',
                }}
              >
                Contact Us
              </Button>
            </Box>
          )}
        </Toolbar>
      </Container>
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{
          keepMounted: true, // Better open performance on mobile.
        }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': { boxSizing: 'border-box', width: 280, bgcolor: '#05101a' },
        }}
      >
        {drawer}
      </Drawer>
    </AppBar>
  );
};

export default Navbar;
