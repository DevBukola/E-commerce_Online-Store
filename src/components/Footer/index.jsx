import { Link } from "react-router-dom";
import Container from "../customs/Container";
import { categories } from "../../data/categories";
import { siteInfo } from "../../data/siteInfo";
import styles from "./index.module.css";

function Footer() {
  const hour = new Date().getHours();
  const openHour = 9;
  const closeHour = 17;
  let isOpen = hour >= openHour && hour <= closeHour;
  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.columns}>
          <div className={styles.about}>
            <p className={styles.brand}>{siteInfo.storeName}</p>
            <p>An online store for shoes, clothing, perfume and watches.</p>

            <div className={styles.openingHours}>
              {isOpen ? (
                <p>We are currently open!</p>
              ) : (
                <p>
                  We are happy to welcome you between {openHour}:00 and{" "}
                  {closeHour}
                  :00
                </p>
              )}
            </div>
          </div>

          <nav aria-label="Shop by category">
            <h2 className={styles.heading}>Shop</h2>
            <ul>
              {categories.map((category) => (
                <li key={category.slug}>
                  <Link to={`/products?category=${category.slug}`}>
                    {category.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Store">
            <h2 className={styles.heading}>Store</h2>
            <ul>
              <li>
                <Link to="/products">All products</Link>
              </li>
              <li>
                <Link to="/contact">Contact us</Link>
              </li>
            </ul>
          </nav>
        </div>

        <p className={styles.copyright}>
          © {new Date().getFullYear()} {siteInfo.storeName}. All rights
          reserved.
        </p>
      </Container>
    </footer>
  );
}

export default Footer;
