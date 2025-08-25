import React from 'react';
import { useForm } from 'react-hook-form';
import { Button, Select, MenuItem } from '@mui/material';

interface FilterFormInputs {
  skillLevel: string;
  location: string;
}

const FilterForm: React.FC = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<FilterFormInputs>();

  const onSubmit = (data: FilterFormInputs) => {
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} aria-label="Filter Form">
      <Select
        fullWidth
        defaultValue="Any"
        {...register('skillLevel')}
        error={!!errors.skillLevel}
      >
        <MenuItem value="Any">Any</MenuItem>
        <MenuItem value="Beginner">Beginner</MenuItem>
        <MenuItem value="Intermediate">Intermediate</MenuItem>
        <MenuItem value="Advanced">Advanced</MenuItem>
      </Select>
      <Select
        fullWidth
        defaultValue="Any"
        {...register('location')}
        error={!!errors.location}
      >
        <MenuItem value="Any">Any</MenuItem>
        <MenuItem value="Location1">Location1</MenuItem>
        <MenuItem value="Location2">Location2</MenuItem>
      </Select>
      <Button type="submit" fullWidth variant="contained" color="primary" disabled={isSubmitting}>
        {isSubmitting ? 'Filtering...' : 'Apply Filters'}
      </Button>
    </form>
  );
};

export default FilterForm;
