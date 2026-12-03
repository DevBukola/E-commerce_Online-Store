import { categories } from "../../../../data/categories";
import styles from "./index.module.css";

// The list of category buttons. `counts` is how many products are in each category.
function CategoryFilter({ selected, onSelect, counts, total }) {
  const options = [
    { slug: "all", label: "All products", count: total },
    ...categories.map((category) => ({ ...category, count: counts[category.slug] ?? 0 })),
  ];

  return (
    <nav aria-label="Categories" className={styles.filter}>
      <ul className={styles.list}>
        {options.map((option) => (
          <li key={option.slug}>
            <button
              type="button"
              className={styles.option}
              aria-pressed={selected === option.slug}
              onClick={() => onSelect(option.slug)}
            >
              <span>{option.label}</span>
              <span className={styles.count}>{option.count}</span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default CategoryFilter;
