import React from 'react';
import { Container, Typography } from '@mui/material';
import PredictionForm from '../components/PredictionForm';

const Predict = () => {
  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Water Quality Prediction
      </Typography>
      <PredictionForm />
    </Container>
  );
};

export default Predict;