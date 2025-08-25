import React from 'react';
import { useForm } from 'react-hook-form';
import { Button, TextField } from '@mui/material';

interface ProductFormInputs {
  productName: string;
  description: string;
  price: number;
}

const ProductForm: React.FC = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<ProductFormInputs>();

  const onSubmit = (data: ProductFormInputs) => {
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} aria-label="Product Form">
      <TextField
        label="Product Name"
        fullWidth
        {...register('productName', { required: 'Product name is required' })}
        error={!!errors.productName}
        helperText={errors.productName?.message}
        aria-required="true"
      />
      <TextField
        label="Description"
        fullWidth
        multiline
        {...register('description', { required: 'Description is required' })}
        error={!!errors.description}
        helperText={errors.description?.message}
        aria-required="true"
      />
      <TextField
        label="Price"
        type="number"
        fullWidth
        {...register('price', { required: 'Price is required', valueAsNumber: true })}
        error={!!errors.price}
        helperText={errors.price?.message}
        aria-required="true"
      />
      <Button type="submit" fullWidth variant="contained" color="primary" disabled={isSubmitting}>
        {isSubmitting ? 'Saving...' : 'Save Product'}
      </Button>
    </form>
  );
};

export default ProductForm;
