'use client';

import React, { useState } from 'react';
import {
  Box,
  Button,
  TextField,
  Grid,
  Paper,
  Typography,
  IconButton
} from '@mui/material';
import {
  Backspace as BackspaceIcon,
  Clear as ClearIcon
} from '@mui/icons-material';

const Numpad = ({ 
  value = '', 
  onChange, 
  maxLength = 10,
  placeholder = 'Enter number',
  disabled = false 
}) => {
  const [displayValue, setDisplayValue] = useState(value);

  const handleNumberClick = (number) => {
    if (disabled || displayValue.length >= maxLength) return;
    
    const newValue = displayValue + number.toString();
    setDisplayValue(newValue);
    if (onChange) {
      onChange(newValue);
    }
  };

  const handleBackspace = () => {
    if (disabled) return;
    
    const newValue = displayValue.slice(0, -1);
    setDisplayValue(newValue);
    if (onChange) {
      onChange(newValue);
    }
  };

  const handleClear = () => {
    if (disabled) return;
    
    setDisplayValue('');
    if (onChange) {
      onChange('');
    }
  };

  const handleDecimal = () => {
    if (disabled || displayValue.includes('.') || displayValue.length >= maxLength) return;
    
    const newValue = displayValue === '' ? '0.' : displayValue + '.';
    setDisplayValue(newValue);
    if (onChange) {
      onChange(newValue);
    }
  };

  // Update internal state when external value changes
  React.useEffect(() => {
    setDisplayValue(value);
  }, [value]);

  const numberButtons = [
    [7, 8, 9],
    [4, 5, 6],
    [1, 2, 3],
    [null, 0, null]
  ];

  return (
    <Paper 
      elevation={3} 
      sx={{ 
        p: 3, 
        maxWidth: 300, 
        mx: 'auto',
        backgroundColor: 'background.paper'
      }}
    >
      <Typography variant="h6" gutterBottom align="center">
        Numpad Input
      </Typography>
      
      {/* Display */}
      <TextField
        fullWidth
        value={displayValue}
        placeholder={placeholder}
        variant="outlined"
        disabled={disabled}
        InputProps={{
          readOnly: true,
          sx: { 
            fontSize: '1.2rem',
            textAlign: 'center',
            '& input': { textAlign: 'center' }
          }
        }}
        sx={{ mb: 2 }}
      />

      {/* Number Grid */}
      <Grid container spacing={1} sx={{ mb: 2 }}>
        {numberButtons.map((row, rowIndex) => (
          row.map((number, colIndex) => (
            <Grid item xs={4} key={`${rowIndex}-${colIndex}`}>
              {number !== null ? (
                <Button
                  fullWidth
                  variant="outlined"
                  size="large"
                  onClick={() => handleNumberClick(number)}
                  disabled={disabled}
                  sx={{ 
                    height: 56,
                    fontSize: '1.2rem',
                    fontWeight: 'bold'
                  }}
                >
                  {number}
                </Button>
              ) : (
                <Box sx={{ height: 56 }} />
              )}
            </Grid>
          ))
        ))}
      </Grid>

      {/* Action Buttons */}
      <Grid container spacing={1}>
        <Grid item xs={4}>
          <Button
            fullWidth
            variant="outlined"
            size="large"
            onClick={handleDecimal}
            disabled={disabled}
            sx={{ 
              height: 56,
              fontSize: '1.2rem',
              fontWeight: 'bold'
            }}
          >
            .
          </Button>
        </Grid>
        <Grid item xs={4}>
          <IconButton
            fullWidth
            color="warning"
            onClick={handleBackspace}
            disabled={disabled}
            sx={{ 
              height: 56,
              border: '1px solid',
              borderColor: 'warning.main',
              borderRadius: 1
            }}
          >
            <BackspaceIcon />
          </IconButton>
        </Grid>
        <Grid item xs={4}>
          <IconButton
            fullWidth
            color="error"
            onClick={handleClear}
            disabled={disabled}
            sx={{ 
              height: 56,
              border: '1px solid',
              borderColor: 'error.main',
              borderRadius: 1
            }}
          >
            <ClearIcon />
          </IconButton>
        </Grid>
      </Grid>
    </Paper>
  );
};

export default Numpad;