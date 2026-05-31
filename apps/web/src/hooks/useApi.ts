import { useState, useEffect, useCallback } from 'react';
import api from '@/lib/api';

interface UseApiOptions<T> {
  url: string;
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
  body?: any;
  autoFetch?: boolean;
  dependencies?: any[];
}

interface UseApiReturn<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export function useApi<T>({ url, method = 'GET', body, autoFetch = true, dependencies = [] }: UseApiOptions<T>): UseApiReturn<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(autoFetch);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const response = method === 'GET'
        ? await api.get(url)
        : await api({ method, url, data: body });

      if (response.data.success) {
        setData(response.data.data);
      } else {
        setError(response.data.error?.message || 'Request failed');
      }
    } catch (err: any) {
      setError(err.response?.data?.error?.message || err.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  }, [url, method, JSON.stringify(body)]);

  useEffect(() => {
    if (autoFetch) {
      fetchData();
    }
  }, [autoFetch, ...dependencies]);

  return { data, loading, error, refetch: fetchData };
}
