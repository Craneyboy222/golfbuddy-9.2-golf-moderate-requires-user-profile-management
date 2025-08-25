import React from 'react';
import { useQuery } from 'react-query';
import axios from 'axios';
import { Grid, Typography, CircularProgress } from '@material-ui/core';
import { OrderTable } from '../../components/OrderTable';

const fetchOrders = async () => {
  const { data } = await axios.get('/api/admin/orders');
  return data;
};

const AdminOrders: React.FC = () => {
  const { data, error, isLoading } = useQuery('adminOrders', fetchOrders);

  if (isLoading) return <CircularProgress aria-label="Loading orders" />;
  if (error) return <Typography color="error">Failed to load orders</Typography>;

  return (
    <div>
      <Typography variant="h4">Order Management</Typography>
      <OrderTable orders={data} />
    </div>
  );
};

export default AdminOrders;