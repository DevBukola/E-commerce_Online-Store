import { useSearchParams } from "react-router-dom";
import { HiMagnifyingGlass } from "react-icons/hi2";
import Container from "../../components/customs/Container";
import Button from "../../components/customs/Button";
import ProductGrid from "../../components/ProductGrid";
import CategoryFilter from "./_partials/CategoryFilter";
import { useProducts } from "../../contexts/ProductsContext/context";
import { usePageTitle } from "../../hooks/usePageTitle";
import { getCategoryLabel } from "../../data/categories";
import styles from "./index.module.css";

const sorters = {
  featured: null,
  "price-low": (a, b) => a.price - b.price,
  "price-high": (a, b) => b.price - a.price,
  name: (a, b) => a.title.localeCompare(b.title),
};

function ProductPage() {
  const { products, status } = useProducts();

  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get("category") || "all";
  const query = searchParams.get("q") || "";
  const sort = searchParams.get("sort") || "featured";

  function updateParam(key, value, defaultValue) {
    const next = new URLSearchParams(searchParams);
    if (value && value !== defaultValue) next.set(key, value);
    else next.delete(key);
    setSearchParams(next, { replace: true });
  }

  const search = query.trim().toLowerCase();
  const visibleProducts = products
    .filter((product) => category === "all" || product.category === category)
    .filter(
      (product) =>
        !search ||
        product.title.toLowerCase().includes(search) ||
        product.description.toLowerCase().includes(search)
    );
  if (sorters[sort]) visibleProducts.sort(sorters[sort]);

  const counts = {};
  for (const product of products) {
    counts[product.category] = (counts[product.category] ?? 0) + 1;
  }

  const heading = category === "all" ? "All products" : getCategoryLabel(category);
  usePageTitle(heading);

  return (
    <Container>
      <div className={styles.page}>
        <div className={styles.heading}>
          <h1>{heading}</h1>
          <p className={styles.count} role="status">
            {status === "ready" &&
              `${visibleProducts.length} ${visibleProducts.length === 1 ? "product" : "products"}`}
          </p>
        </div>

        <div className={styles.layout}>
          <CategoryFilter
            selected={category}
            onSelect={(slug) => updateParam("category", slug, "all")}
            counts={counts}
            total={products.length}
          />

          <div>
            <div className={styles.toolbar}>
              <div className={styles.search}>
                <label htmlFor="product-search" className="sr-only">
                  Search products
                </label>
                <HiMagnifyingGlass size={18} aria-hidden="true" />
                <input
                  id="product-search"
                  type="search"
                  placeholder="Search products"
                  value={query}
                  onChange={(event) => updateParam("q", event.target.value, "")}
                />
              </div>

              <div className={styles.sort}>
                <label htmlFor="product-sort">Sort by</label>
                <select
                  id="product-sort"
                  value={sort}
                  onChange={(event) => updateParam("sort", event.target.value, "featured")}
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: low to high</option>
                  <option value="price-high">Price: high to low</option>
                  <option value="name">Name: A to Z</option>
                </select>
              </div>
            </div>

            <ProductGrid
              products={visibleProducts}
              emptyTitle="No products match your search."
              emptyAction={
                <Button variant="outline" onClick={() => setSearchParams({})}>
                  Clear search and filters
                </Button>
              }
            />
          </div>
        </div>
      </div>
    </Container>
  );
}

export default ProductPage;
