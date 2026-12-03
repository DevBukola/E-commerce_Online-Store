import { useEffect, useState } from "react";
import { useCart } from "../contexts/CartContext/context";

// Adds a product to the cart and keeps `added` true for 1.5 seconds, so that a button can briefly say "Added" and then go back to normal.
export function useAddToCart(product) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;
    const timer = setTimeout(() => setAdded(false), 1500);
    return () => clearTimeout(timer); // tidy up if the component disappears first
  }, [added]);

  function add() {
    addItem(product);
    setAdded(true);
  }

  return { added, add };
}
