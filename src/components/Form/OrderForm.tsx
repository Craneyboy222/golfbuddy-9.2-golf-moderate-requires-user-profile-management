import React from 'react';
import { useForm } from 'react-hook-form';
import { Button, TextField } from '@mui/material';

interface OrderFormInputs {
  customerName: string;
  address: string;
  productID: string;
  quantity: number;
}

const OrderForm: React.FC = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<OrderFormInputs>();

  const onSubmit = (data: OrderFormInputs) => {
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} aria-label="Order Form">
      <TextField
        label="Customer Name"
        fullWidth
        {...register('customerName', { required: 'Customer name is required' })}
        error={!!errors.customerName}
        helperText={errors.customerName?.message}
        aria-required="true"
      />
      <TextField
        label="Address"
        fullWidth
        {...register('address', { required: 'Address is required' })}
        error={!!errors.address}
        helperText={errors.address?.message}
        aria-required="true"
      />
      <TextField
        label="Product ID"
        fullWidth
        {...register('productID', { required: 'Product ID is required' })}
        error={!!errors.productID}
        helperText={errors.productID?.message}
        aria-required="true"
      />
      <TextField
        label="Quantity"
        type="number"
        fullWidth
        {...register('quantity', { required: 'Quantity is required', valueAsNumber: true })}
        error={!!errors.quantity}
        helperText={errors.quantity?.message}
        aria-required="true"
      />
      <Button type="submit" fullWidth variant="contained" color="primary" disabled={isSubmitting}>
        {isSubmitting ? 'Placing Order...' : 'Place Order'}
      </Button>
    </form>
  );
};

export default OrderForm;
