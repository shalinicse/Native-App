//fetchMovies
//fetchMoviesDetails

import { useEffect, useState } from "react";

//useFetch(fetchMovies)

const useFetch = <T>(fetchFunction: () => Promise<T>, autoFetch = true) => {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await fetchFunction();
      setData(result);
    } catch (error) {
      //@ts-ignore
      setError(err instanceof error ? err : new Error("an error occured"));
    } finally {
      setLoading(false);
    }
  };
  
  const reset = () => {
    setData(null);
    setError(null);
    setLoading(false);
  };

  useEffect(() => {
    if (autoFetch) {
      fetchData();
    }
  }, []);
  //hooks need to return something
  return { data, loading, error, refetch: fetchData, reset };
};

export default useFetch;
