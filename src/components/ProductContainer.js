import React, { useState, useEffect } from "react";
import ProductList from "./ProductList.js";
import SkeletonLoader from "./SkeletonLoader";

// ✅ Closure to track fetch attempts and timestamps
function createFetchTracker() {
  let fetchCount = 0;
  let lastFetchTime = null;

  return function trackFetch() {
    fetchCount++;
    lastFetchTime = new Date().toLocaleTimeString();
    console.log(`Fetch #${fetchCount} at ${lastFetchTime}`);
    return { fetchCount, lastFetchTime };
  };
}

const ProductContainer = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fetchInfo, setFetchInfo] = useState({ fetchCount: 0, lastFetchTime: null });

  const trackFetch = createFetchTracker(); // closure instance

  // ✅ Using async/await with promise chaining for UI updates
  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await fetch("https://dummyjson.com/products");
      const data = await res.json();
      await new Promise((resolve) => setTimeout(resolve, 1500)); // simulate slow loading
      setProducts(data.products);
      setLoading(false);
      setFetchInfo(trackFetch());
    } catch (error) {
      console.error("Error fetching products:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div>
      {loading ? (
        <SkeletonLoader count={8} />
      ) : (
        <>
          <div className="text-center mb-4 text-gray-700">
            <p>Last Fetch: {fetchInfo.lastFetchTime}</p>
            <p>Total Fetch Attempts: {fetchInfo.fetchCount}</p>
          </div>
          <ProductList products={products} />
        </>
      )}
    </div>
  );
};

export default ProductContainer;
