import { Link, useParams } from "react-router-dom";
import { HiCheck } from "react-icons/hi2";
import Container from "../../components/customs/Container";
import Button from "../../components/customs/Button";
import ProductGrid from "../../components/ProductGrid";
import Stars from "../../components/Stars";
import Reviews from "./_partials/Reviews";
import { useProducts } from "../../contexts/ProductsContext/context";
import { useAddToCart } from "../../hooks/useAddToCart";
import { usePageTitle } from "../../hooks/usePageTitle";
import { getCategoryLabel } from "../../data/categories";
import { siteInfo } from "../../data/siteInfo";
import { formatCurrency } from "../../utilities/formatting";
import styles from "./index.module.css";

function ProductDetail() {
  const { pId } = useParams();
  const { products, status, retry } = useProducts();
  const product = products.find((item) => item.id === Number(pId));

  usePageTitle(product ? product.title : "Product");

  if (status === "loading") {
    return (
      <Container>
        <div className={styles.loading} role="status">
          Loading product…
        </div>
      </Container>
    );
  }

  if (status === "error") {
    return (
      <Container>
        <div className={styles.message} role="alert">
          <h1>We couldn’t load this product</h1>
          <p>Check your connection and try again.</p>
          <Button onClick={retry}>Try again</Button>
        </div>
      </Container>
    );
  }

  if (!product) {
    return (
      <Container>
        <div className={styles.message}>
          <h1>Product not found</h1>
          <p>This product may have been removed.</p>
          <Button to="/products">Browse all products</Button>
        </div>
      </Container>
    );
  }

  return <ProductView product={product} products={products} />;
}

// Split out so the "add to cart" hook only runs once once it is certain the proudct exists.
function ProductView({ product, products }) {
  const { added, add } = useAddToCart(product);

  const reviews = product.reviewDetail ?? [];
  const average =
    reviews.length > 0
      ? reviews.reduce((sum, review) => sum + parseFloat(review.rating), 0) / reviews.length
      : 0;

  const related = products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 4);

  return (
    <Container>
      <div className={styles.page}>
        <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
          <ol>
            <li>
              <Link to="/products">Products</Link>
            </li>
            <li>
              <Link to={`/products?category=${product.category}`}>
                {getCategoryLabel(product.category)}
              </Link>
            </li>
            <li aria-current="page">{product.title}</li>
          </ol>
        </nav>

        <div className={styles.product}>
          <div className={styles.imageWrap}>
            <img src={product.image} alt={product.title} width="900" height="900" />
          </div>

          <div className={styles.info}>
            <h1>{product.title}</h1>

            <p className={styles.rating}>
              {reviews.length > 0 ? (
                <>
                  <Stars rating={average} />
                  <a href="#reviews">
                    {average.toFixed(1)} ({reviews.length} {reviews.length === 1 ? "review" : "reviews"})
                  </a>
                </>
              ) : (
                <span>No reviews yet</span>
              )}
            </p>

            <p className={styles.price}>{formatCurrency.format(product.price)}</p>
            <p className={styles.description}>{product.description}</p>

            {product.features?.length > 0 && (
              <ul className={styles.features}>
                {product.features.map((feature) => (
                  <li key={feature}>
                    <HiCheck aria-hidden="true" /> {feature}
                  </li>
                ))}
              </ul>
            )}

            <div className={styles.buy}>
              <Button onClick={add} className={styles.addButton}>
                {added ? "Added to cart" : "Add to cart"}
              </Button>
              <span className="sr-only" role="status">
                {added ? `${product.title} added to cart` : ""}
              </span>
              <p className={styles.shipping}>
                Free shipping on orders over {formatCurrency.format(siteInfo.freeShippingFrom).replace(".00", "")}
              </p>
            </div>
          </div>
        </div>

        <Reviews reviews={reviews} />

        {related.length > 0 && (
          <section className={styles.related} aria-labelledby="related-heading">
            <h2 id="related-heading">You may also like</h2>
            <ProductGrid products={related} variant="featured" />
          </section>
        )}
      </div>
    </Container>
  );
}

export default ProductDetail;
