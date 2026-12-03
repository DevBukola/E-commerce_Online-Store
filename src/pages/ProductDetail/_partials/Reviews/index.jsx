import Stars from "../../../../components/Stars";
import styles from "./index.module.css";

// Customer reviews for one product. Each review looks like:
// { shortName, reviewerName, time, reviewText, rating }
function Reviews({ reviews }) {
  return (
    <section id="reviews" className={styles.reviews} aria-labelledby="reviews-heading">
      <h2 id="reviews-heading">Reviews</h2>

      {reviews.length === 0 ? (
        <p className={styles.none}>No reviews yet.</p>
      ) : (
        <ul className={styles.list}>
          {reviews.map((review) => (
            <li key={review.reviewerName} className={styles.review}>
              <div className={styles.avatar} aria-hidden="true">
                {review.shortName}
              </div>
              <div>
                <p className={styles.name}>{review.reviewerName}</p>
                <p className={styles.meta}>
                  <Stars rating={parseFloat(review.rating)} />
                  <span>{review.time.toLowerCase()}</span>
                </p>
                <p className={styles.text}>{review.reviewText}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default Reviews;
