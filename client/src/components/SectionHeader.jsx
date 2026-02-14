import React from 'react';
import { Box, Typography } from '@mui/material';
import { motion } from 'framer-motion';

const SectionHeader = ({ label, title, center = true, light = false }) => {
  return (
    <Box 
        sx={{ 
            textAlign: center ? 'center' : 'left', 
            mb: 8,
            maxWidth: '800px',
            mx: center ? 'auto' : 0
        }}
    >
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
        >
            <Typography 
                variant="h6" 
                color="secondary" 
                gutterBottom 
                sx={{ 
                    letterSpacing: '2px',
                    fontSize: '0.875rem',
                    mb: 1
                }}
            >
                {label}
            </Typography>
            <Typography 
                variant="h2" 
                component="h2" 
                sx={{ 
                    fontWeight: 800,
                    color: light ? 'text.secondary' : 'text.primary',
                    mb: 3
                }}
            >
                {title}
            </Typography>
            <Box 
                sx={{ 
                    width: '80px', 
                    height: '4px', 
                    bgcolor: 'secondary.main', 
                    mx: center ? 'auto' : 0, 
                    borderRadius: '2px' 
                }}
            />
        </motion.div>
    </Box>
  );
};

export default SectionHeader;
