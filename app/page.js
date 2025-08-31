'use client';

import Image from "next/image";
import React, { useState } from 'react';
import { Container, Typography, Box } from '@mui/material';
import Numpad from './components/Numpad';

export default function Home() {
  const [numpadValue, setNumpadValue] = useState('');

  const handleNumpadChange = (value) => {
    setNumpadValue(value);
    console.log('Numpad value:', value);
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Box sx={{ textAlign: 'center', mb: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom>
          MUI Numpad Demo
        </Typography>
        <Typography variant="h6" color="text.secondary" gutterBottom>
          Enter numbers using the numpad below
        </Typography>
        <Typography variant="body1" sx={{ mt: 2 }}>
          Current Value: <strong>{numpadValue || 'None'}</strong>
        </Typography>
      </Box>

      <Box sx={{ display: 'flex', justifyContent: 'center', mb: 4 }}>
        <Numpad 
          value={numpadValue}
          onChange={handleNumpadChange}
          maxLength={15}
          placeholder="Enter a number"
        />
      </Box>

      <Box sx={{ textAlign: 'center' }}>
        <Typography variant="body2" color="text.secondary">
          Features: Numbers 0-9, Decimal point, Backspace, Clear
        </Typography>
      </Box>
    </Container>
  );
}
