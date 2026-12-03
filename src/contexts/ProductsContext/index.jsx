import { useEffect, useState } from "react";
import { ProductsContext } from "./context";

export default function ProductsContextProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("loading");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;

    async function loadProducts() {
      setStatus("loading");
      try {
        const response = await fetch(`${import.meta.env.BASE_URL}products.json`);
        if (!response.ok) throw new Error(`Request failed: ${response.status}`);
        const data = await response.json();
        if (!cancelled) {
          setProducts(data);
          setStatus("ready");
        }
      } catch {
        if (!cancelled) setStatus("error");
      }
    }

    loadProducts();
    return () => {
      cancelled = true;
    };
  }, [attempt]);

  const value = { products, status, retry: () => setAttempt((n) => n + 1) };

  return <ProductsContext.Provider value={value}>{children}</ProductsContext.Provider>;
}
