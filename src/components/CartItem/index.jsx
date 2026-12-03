import { Link } from "react-router-dom";
import Button from "../customs/Button";
import { formatCurrency } from "../../utilities/formatting";
import styles from "./index.module.css";

function CartItem({ item, onAdd, onDecrease, onRemove, onNavigate }) {
  return (
    <li className={styles.item}>
      <Link to={`/products/${item.id}`} onClick={onNavigate} className={styles.thumb}>
        <img src={item.image} alt="" width="72" height="72" />
      </Link>

      <div className={styles.details}>
        <Link to={`/products/${item.id}`} onClick={onNavigate} className={styles.title}>
          {item.title}
        </Link>
        <p className={styles.unit}>{formatCurrency.format(item.price)} each</p>

        <div className={styles.controls}>
          <div className={styles.stepper}>
            <button type="button" onClick={onDecrease} aria-label={`Remove one ${item.title}`}>
              −
            </button>
            <span aria-label={`Quantity: ${item.quantity}`}>{item.quantity}</span>
            <button type="button" onClick={onAdd} aria-label={`Add one more ${item.title}`}>
              +
            </button>
          </div>
          <Button variant="text" onClick={onRemove} aria-label={`Remove ${item.title} from cart`}>
            Remove
          </Button>
        </div>
      </div>

      <p className={styles.lineTotal}>{formatCurrency.format(item.price * item.quantity)}</p>
    </li>
  );
}

export default CartItem;
