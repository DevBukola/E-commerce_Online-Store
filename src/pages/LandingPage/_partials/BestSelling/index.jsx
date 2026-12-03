import { Link } from "react-router-dom";
import Container from "../../../../components/customs/Container";
import ProductGrid from "../../../../components/ProductGrid";
import { useProducts } from "../../../../contexts/ProductsContext/context";
import styles from "./index.module.css";

function BestSelling() {
  const { products } = useProducts();
  // products.json marks the best sellers with "bestSeller": true
  const bestSellers = products.filter((product) => product.bestSeller);

  return (
    <section className={styles.section}>
      <Container>
        <div className={styles.heading}>
          <h2>Best sellers</h2>
          <Link to="/products" className={styles.viewAll}>
            View all products
          </Link>
        </div>
        <ProductGrid products={bestSellers} variant="featured" />
      </Container>
    </section>
  );
}

export default BestSelling;
