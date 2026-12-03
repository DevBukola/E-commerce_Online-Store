import { useEffect, useReducer } from "react";
import { CartContext } from "./context";

const STORAGE_KEY = "lustre-cart";

// A reducer is one function that decides how the cart changes for each action.
// It receives the current cart and an action and returns the new cart.
function cartReducer(cart, action) {
  switch (action.type) {
    case "ADD-PRODUCT": {
      const { id, title, price, image } = action.product;
      const alreadyInCart = cart.items.some((item) => item.id === id);

      if (alreadyInCart) {
        return {
          items: cart.items.map((item) =>
            item.id === id ? { ...item, quantity: item.quantity + 1 } : item
          ),
        };
      }
      // Only keep what the cart needs, not the whole product record.
      return { items: [...cart.items, { id, title, price, image, quantity: 1 }] };
    }

    case "DECREASE-PRODUCT":
      return {
        items: cart.items
          .map((item) =>
            item.id === action.id ? { ...item, quantity: item.quantity - 1 } : item
          )
          .filter((item) => item.quantity > 0), // quantity 0 means remove it
      };

    case "REMOVE-PRODUCT":
      return { items: cart.items.filter((item) => item.id !== action.id) };

    case "CLEAR":
      return { items: [] };

    default:
      return cart;
  }
}

// Runs once when the site loads. Restores the cart saved in the browser.
function loadSavedCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!Array.isArray(saved)) return { items: [] };
    return {
      items: saved.filter(
        (item) =>
          item && typeof item.id === "number" && typeof item.price === "number" && item.quantity > 0
      ),
    };
  } catch {
    return { items: [] };
  }
}

export default function CartContextProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, undefined, loadSavedCart);

  // Save the cart every time it changes, so a page refresh doesn't empty it.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart.items));
    } catch {
      // Storage blocked or full: the cart still works, it just isn't saved.
    }
  }, [cart.items]);

  const totalItems = cart.items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.items.reduce((sum, item) => sum + item.quantity * item.price, 0);

  const value = {
    items: cart.items,
    totalItems,
    subtotal,
    addItem: (product) => dispatch({ type: "ADD-PRODUCT", product }),
    decreaseItem: (id) => dispatch({ type: "DECREASE-PRODUCT", id }),
    removeItem: (id) => dispatch({ type: "REMOVE-PRODUCT", id }),
    clearCart: () => dispatch({ type: "CLEAR" }),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
