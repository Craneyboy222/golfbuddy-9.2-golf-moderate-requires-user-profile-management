import React from 'react';
import LinearProgress from '@mui/material/LinearProgress';

interface ProgressProps {
  value: number;
  max: number;
}

const Progress: React.FC<ProgressProps> = ({ value, max }) => {
  return (
    <div role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={max}>
      <LinearProgress variant="determinate" value={(value / max) * 100} />
    </div>
  );
};

export default Progress;