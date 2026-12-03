import Modal from "../customs/Modal";
import Button from "../customs/Button";
import CartItem from "../CartItem";
import { useCart } from "../../contexts/CartContext/context";
import { useProgress } from "../../contexts/ProgressContext/context";
import { siteInfo } from "../../data/siteInfo";
import { formatCurrency } from "../../utilities/formatting";
import styles from "./index.module.css";

// The cart, which is shown as a modal that slides in from the right.
export default function Cart() {
  const { items, totalItems, subtotal, addItem, decreaseItem, removeItem } = useCart();
  const { progress, hideCart, showCheckout } = useProgress();

  const amountToFreeShipping = siteInfo.freeShippingFrom - subtotal;
  const shippingProgress = Math.min(100, (subtotal / siteInfo.freeShippingFrom) * 100);

  return (
    <Modal variant="drawer" label="Shopping cart" show={progress === "cart"} onClose={hideCart}>
      <div className={styles.cart}>
        <div className={styles.header}>
          <h2>Your cart {totalItems > 0 && <span>({totalItems})</span>}</h2>
          <Button variant="text" onClick={hideCart}>
            Close
          </Button>
        </div>

        {items.length === 0 ? (
          <div className={styles.empty}>
            <p>Your cart is empty.</p>
            <Button to="/products" onClick={hideCart}>
              Browse products
            </Button>
          </div>
        ) : (
          <>
            <ul className={styles.items}>
              {items.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  onAdd={() => addItem(item)}
                  onDecrease={() => decreaseItem(item.id)}
                  onRemove={() => removeItem(item.id)}
                  onNavigate={hideCart}
                />
              ))}
            </ul>

            <div className={styles.footer}>
              <div className={styles.shipping}>
                <p>
                  {amountToFreeShipping > 0
                    ? `Add ${formatCurrency.format(amountToFreeShipping)} more for free shipping`
                    : "You’ve unlocked free shipping"}
                </p>
                <div className={styles.track} aria-hidden="true">
                  <div className={styles.fill} style={{ width: `${shippingProgress}%` }} />
                </div>
              </div>

              <p className={styles.subtotal}>
                <span>Subtotal</span>
                <strong>{formatCurrency.format(subtotal)}</strong>
              </p>
              <Button fullWidth onClick={showCheckout}>
                Proceed to checkout
              </Button>
            </div>
          </>
        )}
      </div>
    </Modal>
  );
}
