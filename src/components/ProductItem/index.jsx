import { Link } from "react-router-dom";
import Button from "../customs/Button";
import { useAddToCart } from "../../hooks/useAddToCart";
import { getCategoryLabel } from "../../data/categories";
import { formatCurrency } from "../../utilities/formatting";
import styles from "./index.module.css";

function ProductItem({ product }) {
  const { added, add } = useAddToCart(product);

  return (
    <li className={styles.card}>
      <Link to={`/products/${product.id}`} className={styles.link}>
        <div className={styles.imageWrap}>
          <img src={product.image} alt={product.title} width="900" height="900" loading="lazy" />
        </div>
        <div className={styles.info}>
          <p className={styles.category}>{getCategoryLabel(product.category)}</p>
          <h3 className={styles.title}>{product.title}</h3>
        </div>
      </Link>

      <div className={styles.buy}>
        <p className={styles.price}>{formatCurrency.format(product.price)}</p>
        <Button variant="onDark" fullWidth onClick={add}>
          {added ? "Added to cart" : "Add to cart"}
        </Button>
        {/* Tells screen-reader users what happened */}
        <span className="sr-only" role="status">
          {added ? `${product.title} added to cart` : ""}
        </span>
      </div>
    </li>
  );
}

export default ProductItem;
