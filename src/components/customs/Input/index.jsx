import { useId } from "react";
import styles from "./index.module.css";

function Input({ label, name, error, multiline = false, ...props }) {
  const id = useId();
  const errorId = `${id}-error`;
  const Field = multiline ? "textarea" : "input";

  return (
    <div className={styles.field}>
      <label htmlFor={id}>{label}</label>
      <Field
        id={id}
        name={name}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={error ? errorId : undefined}
        {...props}
      />
      {error && (
        <p id={errorId} className={styles.error}>
          {error}
        </p>
      )}
    </div>
  );
}

export default Input;
