import Button from "../customs/Button";
import ProductItem from "../ProductItem";
import { useProducts } from "../../contexts/ProductsContext/context";
import styles from "./index.module.css";

// still loading (grey placeholders), failed to load (retry button), or nothing to show.
function ProductGrid({ products, variant, emptyTitle = "No products found", emptyAction }) {
  const { status, retry } = useProducts();

  if (status === "error") {
    return (
      <div className={styles.message} role="alert">
        <p>We couldn’t load the products. Check your connection and try again.</p>
        <Button onClick={retry}>Try again</Button>
      </div>
    );
  }

  if (status === "loading") {
    return (
      <ul className={styles.grid} aria-busy="true">
        {Array.from({ length: 8 }, (_, index) => (
          <li key={index} className={styles.skeleton} aria-hidden="true" />
        ))}
        <li className="sr-only" role="status">
          Loading products
        </li>
      </ul>
    );
  }

  if (products.length === 0) {
    return (
      <div className={styles.message}>
        <p>{emptyTitle}</p>
        {emptyAction}
      </div>
    );
  }

  return (
    <ul className={`${styles.grid} ${variant === "featured" ? styles.featured : ""}`}>
      {products.map((product) => (
        <ProductItem key={product.id} product={product} />
      ))}
    </ul>
  );
}

export default ProductGrid;
