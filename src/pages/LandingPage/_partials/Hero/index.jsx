import Container from "../../../../components/customs/Container";
import Button from "../../../../components/customs/Button";
import styles from "./index.module.css";

const Hero = () => {
  return (
    <section className={styles.hero}>
      <Container>
        <div className={styles.inner}>
          <div className={styles.message}>
            <h1>Fresh arrivals, online</h1>
            <p>Shoes, clothing, perfume and watches. Discover our newest collection today.</p>
            <Button to="/products">View collection</Button>
          </div>
          <div className={styles.imageWrap}>
            <img
              src="/product-images/clothe3.jpg"
              alt="Black crew-neck sweatshirt"
              width="900"
              height="900"
              fetchPriority="high"
            />
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Hero;
