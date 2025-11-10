import React, { useState } from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  TextField,
  Typography,
  Grid,
  Paper,
  Switch,
  FormControlLabel,
  Alert,
  Chip,
  Avatar
} from '@mui/material';
import { styled } from '@mui/material/styles';

const StyledCard = styled(Card)(({ theme }) => ({
  maxWidth: 400,
  margin: theme.spacing(2),
  transition: 'transform 0.3s',
  '&:hover': {
    transform: 'scale(1.05)',
  },
}));

const Assignment6 = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [darkMode, setDarkMode] = useState(false);
  const [showAlert, setShowAlert] = useState(false);

  const handleSubmit = () => {
    if (name && email) {
      setShowAlert(true);
      setTimeout(() => setShowAlert(false), 3000);
    }
  };

  return (
    <Box sx={{ p: 3, bgcolor: darkMode ? 'grey.900' : 'grey.50', minHeight: '100vh' }}>
      <Typography variant="h3" component="h1" gutterBottom align="center" color="primary">
        Assignment 6 - Material-UI
      </Typography>

      <FormControlLabel
        control={<Switch checked={darkMode} onChange={(e) => setDarkMode(e.target.checked)} />}
        label="Dark Mode"
        sx={{ mb: 3 }}
      />

      {showAlert && (
        <Alert severity="success" sx={{ mb: 2 }}>
          Form submitted successfully!
        </Alert>
      )}

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <StyledCard>
            <CardContent>
              <Typography variant="h5" gutterBottom>
                User Form
              </Typography>
              <Box component="form" sx={{ mt: 2 }}>
                <TextField
                  fullWidth
                  label="Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  margin="normal"
                  variant="outlined"
                />
                <TextField
                  fullWidth
                  label="Email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  margin="normal"
                  variant="outlined"
                />
                <Button
                  variant="contained"
                  color="primary"
                  onClick={handleSubmit}
                  sx={{ mt: 2 }}
                  fullWidth
                >
                  Submit
                </Button>
              </Box>
            </CardContent>
          </StyledCard>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper elevation={3} sx={{ p: 3 }}>
            <Typography variant="h5" gutterBottom>
              Profile Card
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <Avatar sx={{ bgcolor: 'primary.main', mr: 2 }}>
                {name ? name[0].toUpperCase() : 'U'}
              </Avatar>
              <Box>
                <Typography variant="h6">{name || 'User Name'}</Typography>
                <Typography variant="body2" color="text.secondary">
                  {email || 'user@example.com'}
                </Typography>
              </Box>
            </Box>
            <Box sx={{ mt: 2 }}>
              <Chip label="React Developer" color="primary" sx={{ mr: 1 }} />
              <Chip label="MUI Expert" color="secondary" />
            </Box>
          </Paper>
        </Grid>
      </Grid>

      <Box sx={{ mt: 4, textAlign: 'center' }}>
        <Button variant="outlined" color="secondary" sx={{ mr: 2 }}>
          Secondary Button
        </Button>
        <Button variant="contained" color="success">
          Success Button
        </Button>
      </Box>
    </Box>
  );
};

export default Assignment6;