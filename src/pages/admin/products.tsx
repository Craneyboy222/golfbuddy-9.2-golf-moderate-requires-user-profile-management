import React from 'react';
import { useQuery } from 'react-query';
import axios from 'axios';
import { Grid, Typography, CircularProgress } from '@material-ui/core';
import { ProductTable } from '../../components/ProductTable';

const fetchProducts = async () => {
  const { data } = await axios.get('/api/admin/products');
  return data;
};

const AdminProducts: React.FC = () => {
  const { data, error, isLoading } = useQuery('adminProducts', fetchProducts);

  if (isLoading) return <CircularProgress aria-label="Loading products" />;
  if (error) return <Typography color="error">Failed to load products</Typography>;

  return (
    <div>
      <Typography variant="h4">Product Management</Typography>
      <ProductTable products={data} />
    </div>
  );
};

export default AdminProducts;