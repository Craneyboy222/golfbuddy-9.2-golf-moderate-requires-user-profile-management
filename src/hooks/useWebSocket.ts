import { useState, useEffect } from 'react';

function useWebSocket(url: string) {
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    const socket = new WebSocket(url);

    socket.onmessage = (event) => {
      setMessage(event.data);
    };

    return () => {
      socket.close();
    };
  }, [url]);

  return { message };
}

export default useWebSocket;