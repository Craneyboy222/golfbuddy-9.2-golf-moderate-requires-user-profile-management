import React from 'react';
import { Typography, Grid } from '@material-ui/core';
import { AdminNavigation } from '../components/AdminNavigation';

const AdminDashboard: React.FC = () => {
  return (
    <Grid container spacing={3}>
      <Grid item xs={12} md={3}>
        <AdminNavigation />
      </Grid>
      <Grid item xs={12} md={9}>
        <Typography variant="h4">Admin Dashboard</Typography>
        <Typography>Welcome to the admin dashboard. Use the navigation to manage different resources.</Typography>
      </Grid>
    </Grid>
  );
};

export default AdminDashboard;