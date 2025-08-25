import React from 'react';
import { useRouter } from 'next/router';
import { useQuery } from 'react-query';
import axios from 'axios';
import { CircularProgress, Typography } from '@material-ui/core';
import { ErrorBoundary } from 'react-error-boundary';
import { OrderDetails } from '../../components/OrderDetails';

const fetchOrder = async (id: string) => {
  const { data } = await axios.get(`/api/orders/${id}`);
  return data;
};

const OrderPage: React.FC = () => {
  const router = useRouter();
  const { id } = router.query;

  const { data, error, isLoading } = useQuery(['order', id], () => fetchOrder(id as string), {
    enabled: !!id,
  });

  if (isLoading) return <CircularProgress aria-label="Loading order details" />;
  if (error) return <Typography color="error">Failed to load order details</Typography>;

  return (
    <ErrorBoundary fallback={<Typography color="error">Something went wrong.</Typography>}>
      <OrderDetails order={data} />
    </ErrorBoundary>
  );
};

export default OrderPage;