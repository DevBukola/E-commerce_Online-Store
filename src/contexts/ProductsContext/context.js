import { createContext, useContext } from "react";

export const ProductsContext = createContext(null);

export function useProducts() {
  const products = useContext(ProductsContext);
  if (!products) throw new Error("useProducts must be used inside ProductsContextProvider");
  return products;
}
