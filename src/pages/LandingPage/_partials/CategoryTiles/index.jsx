import { Link } from "react-router-dom";
import Container from "../../../../components/customs/Container";
import { categories } from "../../../../data/categories";
import styles from "./index.module.css";

function CategoryTiles() {
  return (
    <section className={styles.section}>
      <Container>
        <h2>Shop by category</h2>
        <ul className={styles.tiles}>
          {categories.map((category) => (
            <li key={category.slug}>
              <Link to={`/products?category=${category.slug}`} className={styles.tile}>
                <img src={category.image} alt="" width="900" height="900" loading="lazy" />
                <span className={styles.label}>{category.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export default CategoryTiles;
