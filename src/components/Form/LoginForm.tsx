import React from 'react';
import { useForm } from 'react-hook-form';
import { Button, TextField } from '@mui/material';

interface LoginFormInputs {
  email: string;
  password: string;
}

const LoginForm: React.FC = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<LoginFormInputs>();

  const onSubmit = (data: LoginFormInputs) => {
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} aria-label="Login Form">
      <TextField
        label="Email"
        type="email"
        fullWidth
        {...register('email', { required: 'Email is required' })}
        error={!!errors.email}
        helperText={errors.email?.message}
        aria-required="true"
      />
      <TextField
        label="Password"
        type="password"
        fullWidth
        {...register('password', { required: 'Password is required' })}
        error={!!errors.password}
        helperText={errors.password?.message}
        aria-required="true"
      />
      <Button type="submit" fullWidth variant="contained" color="primary" disabled={isSubmitting}>
        {isSubmitting ? 'Logging in...' : 'Login'}
      </Button>
    </form>
  );
};

export default LoginForm;
