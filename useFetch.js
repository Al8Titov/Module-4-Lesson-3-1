import { useState, useEffect } from 'react';



export function useFetch(url) {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  async function fetchData(requestUrl) {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(requestUrl);
      const result = await response.json();
      setData(result);
    } catch (err) {
      setError(err);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    fetchData(url);
  }, []);

  function refetch(options = {}) {
    let requestUrl = url;

    if (options.params) {
      const queryString = new URLSearchParams(options.params).toString();
      requestUrl = `${url}?${queryString}`;
    }

    fetchData(requestUrl);
  }

  return {
    data,
    isLoading,
    error,
    refetch,
  };
	
}