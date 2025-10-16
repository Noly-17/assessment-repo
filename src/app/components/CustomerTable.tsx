'use client';

import { DataGrid, GridColDef } from '@mui/x-data-grid';
import { Box, Typography, Paper } from '@mui/material';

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
  formattedDateOfBirth?: string;
  formattedCreatedAt?: string;
  formattedUpdatedAt?: string;
}

export default function CustomerTable({
  customers,
}: {
  customers: CustomerRow[];
}) {
  const columns: GridColDef[] = [
    { field: 'id', headerName: 'ID', width: 70 },
    { field: 'firstName', headerName: 'First Name', width: 130 },
    { field: 'lastName', headerName: 'Last Name', width: 130 },
    {
      field: 'formattedDateOfBirth',
      headerName: 'Date of Birth',
      width: 130,
    },
    { field: 'email', headerName: 'Email', width: 200 },
    { field: 'phoneNumber', headerName: 'Phone Number', width: 150 },
    {
      field: 'isActive',
      headerName: 'Active',
      width: 100,
      type: 'boolean',
    },
    {
      field: 'formattedCreatedAt',
      headerName: 'Created At',
      width: 180,
    },
    {
      field: 'formattedUpdatedAt',
      headerName: 'Updated At',
      width: 180,
    },
  ];

  const renderContent = () => {
    return (
      <DataGrid
        rows={customers}
        columns={columns}
        initialState={{
          pagination: {
            paginationModel: { page: 0, pageSize: 5 },
          },
        }}
        pageSizeOptions={[5, 10]}
        checkboxSelection
        disableRowSelectionOnClick
      />
    );
  };

  return (
    <Paper elevation={3} sx={{ p: 3, mt: 4 }}>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 2,
        }}
      >
        <Typography variant="h5" component="h2">
          Customer List
        </Typography>
      </Box>
      <Box sx={{ height: 400, width: '100%' }}>{renderContent()}</Box>
    </Paper>
  );
}
