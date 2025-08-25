import React from 'react';
import { useForm } from 'react-hook-form';
import { Button, TextField } from '@mui/material';

interface SearchFormInputs {
  searchTerm: string;
  location: string;
}

const SearchForm: React.FC = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<SearchFormInputs>();

  const onSubmit = (data: SearchFormInputs) => {
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} aria-label="Search Form">
      <TextField
        label="Search Term"
        fullWidth
        {...register('searchTerm', { required: 'Search term is required' })}
        error={!!errors.searchTerm}
        helperText={errors.searchTerm?.message}
        aria-required="true"
      />
      <TextField
        label="Location"
        fullWidth
        {...register('location', { required: 'Location is required' })}
        error={!!errors.location}
        helperText={errors.location?.message}
        aria-required="true"
      />
      <Button type="submit" fullWidth variant="contained" color="primary" disabled={isSubmitting}>
        {isSubmitting ? 'Searching...' : 'Search'}
      </Button>
    </form>
  );
};

export default SearchForm;
