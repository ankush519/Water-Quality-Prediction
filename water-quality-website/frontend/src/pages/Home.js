import React from 'react';
import { Container, Typography, Paper, Button, Grid } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h3" gutterBottom>
          Welcome to Water Quality Prediction
        </Typography>
        <Typography variant="h6" color="text.secondary" paragraph>
          Make informed decisions about water quality using our advanced ML model
        </Typography>
        
        <Grid container spacing={3} sx={{ mt: 4 }}>
          <Grid item xs={12} md={4}>
            <Button 
              variant="contained" 
              fullWidth 
              size="large"
              onClick={() => navigate('/predict')}
            >
              Start Prediction
            </Button>
          </Grid>
          <Grid item xs={12} md={4}>
            <Button 
              variant="outlined" 
              fullWidth 
              size="large"
              onClick={() => navigate('/history')}
            >
              View History
            </Button>
          </Grid>
          <Grid item xs={12} md={4}>
            <Button 
              variant="outlined" 
              fullWidth 
              size="large"
              onClick={() => navigate('/dashboard')}
            >
              Dashboard
            </Button>
          </Grid>
        </Grid>
      </Paper>
    </Container>
  );
};

export default Home;