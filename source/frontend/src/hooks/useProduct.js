import { useState, useEffect } from 'react';

const useProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('http://localhost:5400/api/products')
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => {
        console.error('Lỗi khi gọi API:', err);
        setError(err);
      })
      .finally(() => setLoading(false));
  }, []);

  return { products, loading, error };
};

export default useProducts;