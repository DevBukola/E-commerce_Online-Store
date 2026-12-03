const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


export function validate(values, requiredFields) {
  const errors = {};

  for (const [name, label] of Object.entries(requiredFields)) {
    const value = String(values[name] ?? "").trim();

    if (!value) {
      errors[name] = `Enter your ${label}.`;
    } else if (name === "email" && !emailPattern.test(value)) {
      errors[name] = "Enter a valid email address, like name@example.com.";
    }
  }

  return errors;
}
