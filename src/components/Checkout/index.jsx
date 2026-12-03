import { useState } from "react";
import { HiCheckCircle } from "react-icons/hi2";
import Modal from "../customs/Modal";
import Button from "../customs/Button";
import Input from "../customs/Input";
import { useCart } from "../../contexts/CartContext/context";
import { useProgress } from "../../contexts/ProgressContext/context";
import { formatCurrency } from "../../utilities/formatting";
import { validate } from "../../utilities/validation";
import styles from "./index.module.css";

// These are the fields that must be filled in.
const requiredFields = {
  fullName: "full name",
  email: "email address",
  address: "street address",
  city: "city",
  state: "state or region",
  postalCode: "postal code",
};

function makeOrderReference() {
  return `LUS-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
}

function Checkout() {
  const { items, subtotal, clearCart } = useCart();
  const { progress, hideCheckout, showCart } = useProgress();
  const [errors, setErrors] = useState({});
  const [order, setOrder] = useState(null); // filled in once the order is placed.

  function handleClose() {
    hideCheckout();
    setErrors({});
    setOrder(null);
  }

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));

    const foundErrors = validate(values, requiredFields);
    setErrors(foundErrors);

    const firstInvalid = Object.keys(requiredFields).find((name) => foundErrors[name]);
    if (firstInvalid) {
      form.elements[firstInvalid].focus();
      return;
    }

    // This store has no server yet, so the order is only simulated. Values and items will be sent to the API here later, to make it real.
    setOrder({ reference: makeOrderReference(), email: values.email, total: subtotal });
    clearCart();
  }

  // Remove an error as soon as the person starts fixing that field.
  function handleInput(event) {
    const { name } = event.target;
    if (errors[name]) setErrors((current) => ({ ...current, [name]: undefined }));
  }

  return (
    <Modal label="Checkout" show={progress === "checkout"} onClose={handleClose}>
      {order ? (
        <div className={styles.success}>
          <HiCheckCircle size={48} className={styles.check} aria-hidden="true" />
          <h2>Order received</h2>
          <p>
            Thank you for your order. We’ll send the details to <strong>{order.email}</strong>.
          </p>
          <p className={styles.reference}>
            Order number: <strong>{order.reference}</strong> · Total:{" "}
            <strong>{formatCurrency.format(order.total)}</strong>
          </p>
          <Button to="/products" onClick={handleClose}>
            Continue shopping
          </Button>
        </div>
      ) : (
        <form className={styles.form} onSubmit={handleSubmit} onInput={handleInput} noValidate>
          <h2>Checkout</h2>

          <ul className={styles.summary} aria-label="Order summary">
            {items.map((item) => (
              <li key={item.id}>
                <span>
                  {item.title} × {item.quantity}
                </span>
                <span>{formatCurrency.format(item.price * item.quantity)}</span>
              </li>
            ))}
            <li className={styles.total}>
              <span>Total</span>
              <span>{formatCurrency.format(subtotal)}</span>
            </li>
          </ul>

          <Input label="Full name" name="fullName" autoComplete="name" error={errors.fullName} />
          <Input
            label="Email address"
            name="email"
            type="email"
            autoComplete="email"
            error={errors.email}
          />
          <Input
            label="Street address"
            name="address"
            autoComplete="street-address"
            error={errors.address}
          />
          <div className={styles.row}>
            <Input label="City" name="city" autoComplete="address-level2" error={errors.city} />
            <Input
              label="State or region"
              name="state"
              autoComplete="address-level1"
              error={errors.state}
            />
            <Input
              label="Postal code"
              name="postalCode"
              autoComplete="postal-code"
              error={errors.postalCode}
            />
          </div>

          <div className={styles.actions}>
            <Button
              variant="text"
              onClick={() => {
                hideCheckout();
                showCart();
              }}
            >
              Back to cart
            </Button>
            <Button type="submit">Place order</Button>
          </div>
        </form>
      )}
    </Modal>
  );
}

export default Checkout;
