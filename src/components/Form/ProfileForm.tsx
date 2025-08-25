import React from 'react';
import { useForm } from 'react-hook-form';
import { Button, TextField, Select, MenuItem } from '@mui/material';

interface ProfileFormInputs {
  name: string;
  email: string;
  skillLevel: string;
  location: string;
  profileVisibility: string;
}

const ProfileForm: React.FC = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<ProfileFormInputs>();

  const onSubmit = (data: ProfileFormInputs) => {
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} aria-label="Profile Form">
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
        disabled
        {...register('email')}
        aria-readonly="true"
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
      <Select
        fullWidth
        defaultValue="Public"
        {...register('profileVisibility', { required: 'Profile visibility is required' })}
        error={!!errors.profileVisibility}
        aria-required="true"
      >
        <MenuItem value="Public">Public</MenuItem>
        <MenuItem value="Private">Private</MenuItem>
      </Select>
      <Button type="submit" fullWidth variant="contained" color="primary" disabled={isSubmitting}>
        {isSubmitting ? 'Saving...' : 'Save Profile'}
      </Button>
    </form>
  );
};

export default ProfileForm;
