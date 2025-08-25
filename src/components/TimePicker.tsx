import React from 'react';
import { TextField } from '@mui/material';
import { LocalizationProvider, TimePicker as MuiTimePicker } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';

type TimePickerProps = {
  label: string;
  value: Date | null;
  onChange: (date: Date | null) => void;
  className?: string;
};

const TimePicker: React.FC<TimePickerProps> = ({ label, value, onChange, className = '' }) => {
  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <MuiTimePicker
        label={label}
        value={value}
        onChange={onChange}
        renderInput={(params) => <TextField {...params} className={className} />}
      />
    </LocalizationProvider>
  );
};

export default TimePicker;