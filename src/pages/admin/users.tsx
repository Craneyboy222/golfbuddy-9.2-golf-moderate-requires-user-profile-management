import React from 'react';
import { useQuery } from 'react-query';
import axios from 'axios';
import { Grid, Typography, CircularProgress } from '@material-ui/core';
import { UserTable } from '../../components/UserTable';

const fetchUsers = async () => {
  const { data } = await axios.get('/api/admin/users');
  return data;
};

const AdminUsers: React.FC = () => {
  const { data, error, isLoading } = useQuery('adminUsers', fetchUsers);

  if (isLoading) return <CircularProgress aria-label="Loading users" />;
  if (error) return <Typography color="error">Failed to load users</Typography>;

  return (
    <div>
      <Typography variant="h4">User Management</Typography>
      <UserTable users={data} />
    </div>
  );
};

export default AdminUsers;