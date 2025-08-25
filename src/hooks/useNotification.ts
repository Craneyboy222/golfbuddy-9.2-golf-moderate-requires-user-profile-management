import { useState, useEffect } from 'react';

function useNotification() {
  const [permission, setPermission] = useState(Notification.permission);

  useEffect(() => {
    if (permission !== 'granted') {
      Notification.requestPermission().then(setPermission);
    }
  }, [permission]);

  const notify = (title: string, options: NotificationOptions = {}) => {
    if (permission === 'granted') {
      new Notification(title, options);
    }
  };

  return { notify };
}

export default useNotification;