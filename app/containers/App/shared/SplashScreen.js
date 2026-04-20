import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';

function SplashScreen() {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        px: 2,
        backgroundColor: '#dcefe1',
        backgroundImage: 'linear-gradient(135deg, rgba(209, 234, 216, 0.62) 0%, rgba(229, 244, 233, 0.52) 48%, rgba(255, 255, 255, 0.68) 100%), url(/images/screen/medical-white-bg.svg)',
        backgroundSize: 'cover, cover',
        backgroundPosition: 'center, center',
        backgroundRepeat: 'no-repeat, no-repeat',
      }}
    >
      <Paper
        elevation={4}
        sx={{
          width: '100%',
          maxWidth: 360,
          py: 6,
          px: 3,
          textAlign: 'center',
          borderRadius: '12px',
          backgroundColor: 'rgba(255,255,255,0.94)',
          backdropFilter: 'blur(6px)',
        }}
      >
        <Box
          component="img"
          src="/images/logo/eleos-clinique.png"
          alt="Eleos Clinique"
          sx={{ width: 88, height: 'auto', mb: 3 }}
        />
        <Typography variant="h5" sx={{ mb: 1 }}>
          Eleos Clinique
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          Preparing your workspace
        </Typography>
        <Box
          sx={{
            width: '100%',
            height: 8,
            borderRadius: '999px',
            overflow: 'hidden',
            backgroundColor: 'rgba(30, 152, 42, 0.12)',
            position: 'relative',
          }}
        >
          <Box
            sx={{
              width: '45%',
              height: '100%',
              borderRadius: '999px',
              backgroundColor: 'primary.main',
              animation: 'loader-slide 1.35s ease-in-out infinite, loader-blink 0.9s ease-in-out infinite',
              '@keyframes loader-slide': {
                '0%': {
                  transform: 'translateX(-100%)',
                },
                '50%': {
                  transform: 'translateX(70%)',
                },
                '100%': {
                  transform: 'translateX(220%)',
                },
              },
              '@keyframes loader-blink': {
                '0%, 100%': {
                  opacity: 0.35,
                },
                '50%': {
                  opacity: 1,
                },
              },
            }}
          />
        </Box>
      </Paper>
    </Box>
  );
}

export default SplashScreen;