import React from 'react';
import { useForm } from 'react-hook-form';
import { Button, TextField, Select, MenuItem } from '@mui/material';

interface RegisterFormInputs {
  name: string;
  email: string;
  password: string;
  skillLevel: string;
  location: string;
}

const RegisterForm: React.FC = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<RegisterFormInputs>();

  const onSubmit = (data: RegisterFormInputs) => {
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} aria-label="Register Form">
      <TextField
        label="Name"
        fullWidth
        {...register('name', { required: 'Name is required' })}
        error={!!errors.name}
        helperText={errors.name?.message}
        aria-required="true"
      />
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
      <Select
        fullWidth
        defaultValue="Beginner"
        {...register('skillLevel', { required: 'Skill level is required' })}
        error={!!errors.skillLevel}
        aria-required="true"
      >
        <MenuItem value="Beginner">Beginner</MenuItem>
        <MenuItem value="Intermediate">Intermediate</MenuItem>
        <MenuItem value="Advanced">Advanced</MenuItem>
      </Select>
      <TextField
        label="Location"
        fullWidth
        {...register('location', { required: 'Location is required' })}
        error={!!errors.location}
        helperText={errors.location?.message}
        aria-required="true"
      />
      <Button type="submit" fullWidth variant="contained" color="primary" disabled={isSubmitting}>
        {isSubmitting ? 'Registering...' : 'Register'}
      </Button>
    </form>
  );
};

export default RegisterForm;
