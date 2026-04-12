import React, { useState } from 'react';
import { Box, Tooltip, Zoom, Typography } from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';

const WHATSAPP_NUMBER = '919650415243'; // Country code + number, no + or spaces
const WHATSAPP_MESSAGE = 'Hello! I found your website and I\'m interested in your products/services. Can you please help me?';

const WhatsAppButton = () => {
    const [hovered, setHovered] = useState(false);

    const handleClick = () => {
        const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
        window.open(url, '_blank', 'noopener,noreferrer');
    };

    return (
        <Box
            sx={{
                position: 'fixed',
                bottom: { xs: 24, md: 32 },
                right: { xs: 20, md: 32 },
                zIndex: 9999,
                display: 'flex',
                alignItems: 'center',
                gap: 1.5,
            }}
        >
            {/* Tooltip Message */}
            <AnimatePresence>
                {hovered && (
                    <motion.div
                        initial={{ opacity: 0, x: 20, scale: 0.8 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{ opacity: 0, x: 20, scale: 0.8 }}
                        transition={{ duration: 0.2 }}
                    >
                        <Box
                            sx={{
                                bgcolor: '#FFFFFF',
                                color: '#0F172A',
                                px: 2,
                                py: 1,
                                borderRadius: 2,
                                boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
                                border: '1px solid #E2E8F0',
                                whiteSpace: 'nowrap',
                            }}
                        >
                            <Typography variant="body2" fontWeight={600} sx={{ fontSize: '0.85rem' }}>
                                Chat with us on WhatsApp
                            </Typography>
                            <Typography variant="caption" color="#64748B">
                                Typically replies instantly
                            </Typography>
                        </Box>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Button */}
            <Box sx={{ position: 'relative' }}>
                {/* Pulse ring */}
                <Box
                    sx={{
                        position: 'absolute',
                        inset: 0,
                        borderRadius: '50%',
                        bgcolor: '#25D366',
                        animation: 'whatsapp-pulse 2s infinite',
                        '@keyframes whatsapp-pulse': {
                            '0%': { transform: 'scale(1)', opacity: 0.6 },
                            '70%': { transform: 'scale(1.5)', opacity: 0 },
                            '100%': { transform: 'scale(1.5)', opacity: 0 },
                        },
                    }}
                />

                <motion.button
                    onClick={handleClick}
                    onMouseEnter={() => setHovered(true)}
                    onMouseLeave={() => setHovered(false)}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    style={{
                        position: 'relative',
                        width: 60,
                        height: 60,
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #25D366, #128C7E)',
                        border: 'none',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 8px 25px rgba(37, 211, 102, 0.5)',
                        zIndex: 1,
                    }}
                >
                    {/* WhatsApp SVG Icon */}
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        width="30"
                        height="30"
                        fill="white"
                    >
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                </motion.button>
            </Box>
        </Box>
    );
};

export default WhatsAppButton;
