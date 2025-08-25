import React from 'react';
import { Badge, IconButton } from '@mui/material';
import NotificationsIcon from '@mui/icons-material/Notifications';

interface NotificationProps {
  count: number;
  onClick: () => void;
}

const Notification: React.FC<NotificationProps> = ({ count, onClick }) => {
  return (
    <IconButton aria-label="show notifications" color="inherit" onClick={onClick}>
      <Badge badgeContent={count} color="error">
        <NotificationsIcon />
      </Badge>
    </IconButton>
  );
};

export default Notification;