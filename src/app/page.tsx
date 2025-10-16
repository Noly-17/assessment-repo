'use server';

import { Container, Typography, Stack } from '@mui/material';
import CustomerForm from './components/CustomerForm';
import CustomerTable from './components/CustomerTable';
import { format } from 'date-fns';

interface CustomerRow {
  id: number;
  firstName: string;
  lastName: string;
  dateOfBirth: string | null;
  email: string;
  phoneNumber: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

async function getCustomers() {
  const response = await fetch('http://localhost:3000/api/customers');

  if (!response.ok) {
    return [];
  }

  const data: CustomerRow[] = await response.json();

  return data.map((customer) => ({
    ...customer,
    formattedDateOfBirth: formatDate(customer.dateOfBirth),
    formattedCreatedAt: formatDate(customer.createdAt, 'PPp'),
    formattedUpdatedAt: formatDate(customer.updatedAt, 'PPp'),
  }));
}

function formatDate(dateString: string | null, formatStr = 'PP'): string {
  if (!dateString) return '';
  try {
    return format(new Date(dateString), formatStr);
  } catch {
    return dateString;
  }
}

export default async function Home() {
  const customers = await getCustomers();

  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ mb: 4 }}>
        Customer Management
      </Typography>

      <Stack spacing={4}>
        <Stack
          sx={{
            flex: { md: 1 },
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <CustomerForm />
        </Stack>
        <Stack sx={{ flex: { md: 2 } }}>
          <CustomerTable customers={customers} />
        </Stack>
      </Stack>
    </Container>
  );
}
