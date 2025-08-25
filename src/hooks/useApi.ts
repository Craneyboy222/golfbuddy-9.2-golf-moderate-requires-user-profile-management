import { useState, useEffect } from 'react';
import axios, { AxiosError } from 'axios';

interface ApiState<T> {
  data: T | null;
  error: AxiosError | null;
  loading: boolean;
}

const useApi = <T>(url: string) => {
  const [state, setState] = useState<ApiState<T>>({
    data: null,
    error: null,
    loading: true,
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(url);
        setState({ data: response.data, error: null, loading: false });
      } catch (error) {
        setState({ data: null, error, loading: false });
      }
    };

    fetchData();
  }, [url]);

  return state;
};

export default useApi;