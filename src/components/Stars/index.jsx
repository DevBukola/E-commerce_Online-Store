import { FaRegStar, FaStar } from "react-icons/fa";
import styles from "./index.module.css";

// Shows a rating (like 4.3) as five stars, rounded to the nearest whole star.
export default function Stars({ rating }) {
  const rounded = Math.round(rating);

  return (
    <span className={styles.stars} role="img" aria-label={`Rated ${rating.toFixed(1)} out of 5`}>
      {[1, 2, 3, 4, 5].map((n) => (n <= rounded ? <FaStar key={n} /> : <FaRegStar key={n} />))}
    </span>
  );
}
