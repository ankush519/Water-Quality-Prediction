import React, { useState } from 'react';
import { 
  Paper, 
  TextField, 
  Button, 
  Grid, 
  Typography, 
  Box,
  Alert 
} from '@mui/material';
import axios from 'axios';

const PredictionForm = () => {
  const [formData, setFormData] = useState({
    ph: '',
    hardness: '',
    solids: '',
    chloramines: '',
    sulfate: '',
    conductivity: '',
    organic_carbon: '',
    trihalomethanes: '',
    turbidity: ''
  });

  const [prediction, setPrediction] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await axios.post('http://localhost:5000/predict', formData);
      setPrediction(response.data.prediction);
    } catch (err) {
      setError(err.response?.data?.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Paper elevation={3} sx={{ p: 4, m: 2 }}>
      <Typography variant="h5" gutterBottom>
        Water Quality Prediction
      </Typography>
      
      <form onSubmit={handleSubmit}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="pH Value"
              name="ph"
              type="number"
              value={formData.ph}
              onChange={handleChange}
              inputProps={{ step: "0.1", min: "0", max: "14" }}
              required
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="Hardness"
              name="hardness"
              type="number"
              value={formData.hardness}
              onChange={handleChange}
              required
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="Solids (TDS)"
              name="solids"
              type="number"
              value={formData.solids}
              onChange={handleChange}
              required
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="Chloramines"
              name="chloramines"
              type="number"
              value={formData.chloramines}
              onChange={handleChange}
              required
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="Sulfate"
              name="sulfate"
              type="number"
              value={formData.sulfate}
              onChange={handleChange}
              required
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="Conductivity"
              name="conductivity"
              type="number"
              value={formData.conductivity}
              onChange={handleChange}
              required
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="Organic Carbon"
              name="organic_carbon"
              type="number"
              value={formData.organic_carbon}
              onChange={handleChange}
              required
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="Trihalomethanes"
              name="trihalomethanes"
              type="number"
              value={formData.trihalomethanes}
              onChange={handleChange}
              required
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="Turbidity"
              name="turbidity"
              type="number"
              value={formData.turbidity}
              onChange={handleChange}
              required
            />
          </Grid>
        </Grid>

        <Box sx={{ mt: 3, mb: 2 }}>
          <Button
            type="submit"
            variant="contained"
            color="primary"
            size="large"
            fullWidth
            disabled={loading}
          >
            {loading ? 'Predicting...' : 'Predict Water Quality'}
          </Button>
        </Box>
      </form>

      {error && (
        <Alert severity="error" sx={{ mt: 2 }}>
          {error}
        </Alert>
      )}

      {prediction && (
        <Alert severity="success" sx={{ mt: 2 }}>
          Prediction Result: {prediction === 1 ? 'Safe for Drinking' : 'Not Safe for Drinking'}
        </Alert>
      )}
    </Paper>
  );
};

export default PredictionForm;