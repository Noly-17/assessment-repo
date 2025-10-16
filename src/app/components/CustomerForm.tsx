'use client';

import { useState } from 'react';
import {
  Box,
  TextField,
  FormControlLabel,
  Switch,
  Button,
  Typography,
  Paper,
  Stack,
  Alert,
  Snackbar,
} from '@mui/material';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { LocalizationProvider, DatePicker } from '@mui/x-date-pickers';

interface CustomerData {
  firstName: string;
  lastName: string;
  dateOfBirth: Date | null;
  email: string;
  phoneNumber: string;
  isActive: boolean;
}

const initialCustomerState: CustomerData = {
  firstName: '',
  lastName: '',
  dateOfBirth: null,
  email: '',
  phoneNumber: '',
  isActive: true,
};

export default function CustomerForm() {
  const [customer, setCustomer] = useState<CustomerData>(initialCustomerState);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, checked } = event.target;
    setCustomer({
      ...customer,
      [name]: name === 'isActive' ? checked : value,
    });
  };

  const handleDateChange = (date: Date | null) => {
    setCustomer({
      ...customer,
      dateOfBirth: date,
    });
  };

  const resetForm = () => {
    setCustomer(initialCustomerState);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('http://localhost:3000/api/customers', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(customer),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to save customer');
      }

      setSuccess(true);
      resetForm();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'An unknown error occurred'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Paper elevation={3} sx={{ p: 3, maxWidth: 600, mx: 'auto' }}>
      <Typography variant="h5" component="h1" gutterBottom>
        Customer Details
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Box component="form" onSubmit={handleSubmit} noValidate>
        <Stack spacing={2}>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <TextField
              required
              fullWidth
              id="firstName"
              label="First Name"
              name="firstName"
              value={customer.firstName}
              onChange={handleChange}
            />
            <TextField
              required
              fullWidth
              id="lastName"
              label="Last Name"
              name="lastName"
              value={customer.lastName}
              onChange={handleChange}
            />
          </Stack>

          <LocalizationProvider dateAdapter={AdapterDateFns}>
            <DatePicker
              label="Date of Birth"
              value={customer.dateOfBirth}
              onChange={handleDateChange}
              slotProps={{ textField: { fullWidth: true } }}
            />
          </LocalizationProvider>

          <TextField
            required
            fullWidth
            id="email"
            label="Email Address"
            name="email"
            type="email"
            value={customer.email}
            onChange={handleChange}
          />

          <TextField
            fullWidth
            id="phoneNumber"
            label="Phone Number"
            name="phoneNumber"
            value={customer.phoneNumber}
            onChange={handleChange}
          />

          <FormControlLabel
            control={
              <Switch
                checked={customer.isActive}
                onChange={handleChange}
                name="isActive"
                color="primary"
              />
            }
            label="Active Customer"
          />

          <Button
            type="submit"
            fullWidth
            variant="contained"
            color="primary"
            disabled={loading}
          >
            {loading ? 'Saving...' : 'Save Customer'}
          </Button>
        </Stack>
      </Box>

      <Snackbar
        open={success}
        autoHideDuration={6000}
        onClose={() => setSuccess(false)}
      >
        <Alert onClose={() => setSuccess(false)} severity="success">
          Customer saved successfully!
        </Alert>
      </Snackbar>
    </Paper>
  );
}
