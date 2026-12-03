import styles from "./index.module.css";

// This centres page content and stops it from getting too wide on big screens.
export default function Container({ children, className = "" }) {
  return <div className={`${styles.container} ${className}`}>{children}</div>;
}
