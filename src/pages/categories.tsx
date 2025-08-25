import React from 'react';
import { useQuery } from 'react-query';
import axios from 'axios';
import { Grid, Typography, CircularProgress } from '@material-ui/core';
import { CategoryCard } from '../components/CategoryCard';

const fetchCategories = async () => {
  const { data } = await axios.get('/api/categories');
  return data;
};

const CategoriesPage: React.FC = () => {
  const { data, error, isLoading } = useQuery('categories', fetchCategories);

  if (isLoading) return <CircularProgress aria-label="Loading categories" />;
  if (error) return <Typography color="error">Failed to load categories</Typography>;

  return (
    <Grid container spacing={3}>
      {data.map((category) => (
        <Grid item xs={12} sm={6} md={4} key={category.id}>
          <CategoryCard category={category} />
        </Grid>
      ))}
    </Grid>
  );
};

export default CategoriesPage;