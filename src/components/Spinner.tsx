import React from 'react';
import CircularProgress from '@mui/material/CircularProgress';

const Spinner: React.FC = () => {
  return (
    <div role="status" aria-label="Loading">
      <CircularProgress />
    </div>
  );
};

export default Spinner;