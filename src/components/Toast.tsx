import React from 'react';
import Snackbar from '@mui/material/Snackbar';
import Alert from './Alert';

interface ToastProps {
  open: boolean;
  message: string;
  severity: "success" | "error" | "warning" | "info";
  onClose: () => void;
}

const Toast: React.FC<ToastProps> = ({ open, message, severity, onClose }) => {
  return (
    <Snackbar open={open} autoHideDuration={6000} onClose={onClose}>
      <Alert onClose={onClose} severity={severity} message={message} />
    </Snackbar>
  );
};

export default Toast;