import { Link } from "react-router-dom";
import styles from "./index.module.css";

function Button({ children, variant = "primary", fullWidth = false, to, className = "", ...props }) {
  const classes = [styles.btn, styles[variant], fullWidth && styles.full, className]
    .filter(Boolean)
    .join(" ");

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  // type="button" stops it submitting a form by accident.
  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}

export default Button;
