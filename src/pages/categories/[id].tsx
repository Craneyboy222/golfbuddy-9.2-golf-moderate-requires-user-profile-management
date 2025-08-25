import React from 'react';
import { useRouter } from 'next/router';
import { useQuery } from 'react-query';
import axios from 'axios';
import { CircularProgress, Typography } from '@material-ui/core';
import { ErrorBoundary } from 'react-error-boundary';
import { CategoryDetails } from '../../components/CategoryDetails';

const fetchCategory = async (id: string) => {
  const { data } = await axios.get(`/api/categories/${id}`);
  return data;
};

const CategoryDetailPage: React.FC = () => {
  const router = useRouter();
  const { id } = router.query;

  const { data, error, isLoading } = useQuery(['category', id], () => fetchCategory(id as string), {
    enabled: !!id,
  });

  if (isLoading) return <CircularProgress aria-label="Loading category details" />;
  if (error) return <Typography color="error">Failed to load category details</Typography>;

  return (
    <ErrorBoundary fallback={<Typography color="error">Something went wrong.</Typography>}>
      <CategoryDetails category={data} />
    </ErrorBoundary>
  );
};

export default CategoryDetailPage;