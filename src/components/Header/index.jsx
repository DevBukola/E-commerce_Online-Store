import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { HiBars3, HiOutlineShoppingBag, HiXMark } from "react-icons/hi2";
import Container from "../customs/Container";
import { useCart } from "../../contexts/CartContext/context";
import { useProgress } from "../../contexts/ProgressContext/context";
import styles from "./index.module.css";

const links = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Products" },
  { to: "/contact", label: "Contact" },
];

function Header() {
  const { totalItems } = useCart();
  const { showCart } = useProgress();
  const [menuOpen, setMenuOpen] = useState(false);

  // Lets the Escape key close the mobile menu.
  useEffect(() => {
    if (!menuOpen) return;
    function handleKey(event) {
      if (event.key === "Escape") setMenuOpen(false);
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [menuOpen]);

  return (
    <header className={styles.header}>
      <Container>
        <div className={styles.bar}>
          <Link to="/" className={styles.brand}>
            Lustré
          </Link>

          <nav
            id="main-nav"
            aria-label="Main"
            className={`${styles.nav} ${menuOpen ? styles.open : ""}`}
          >
            <ul className={styles.navList}>
              {links.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    end={link.to === "/"}
                    className={styles.navLink}
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.actions}>
            <button
              type="button"
              className={styles.cartButton}
              onClick={showCart}
              aria-label={`Open cart, ${totalItems} ${totalItems === 1 ? "item" : "items"}`}
            >
              <HiOutlineShoppingBag size={24} aria-hidden="true" />
              <span className={styles.cartText}>Cart</span>
              {totalItems > 0 && <span className={styles.badge}>{totalItems}</span>}
            </button>

            <button
              type="button"
              className={styles.menuButton}
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="main-nav"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
            >
              {menuOpen ? <HiXMark size={26} /> : <HiBars3 size={26} />}
            </button>
          </div>
        </div>
      </Container>
    </header>
  );
}

export default Header;
