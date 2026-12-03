import Container from "../../components/customs/Container";
import Button from "../../components/customs/Button";
import { usePageTitle } from "../../hooks/usePageTitle";
import styles from "./index.module.css";

function NotFoundPage() {
  usePageTitle("Page not found");

  return (
    <Container>
      <div className={styles.page}>
        <h1>Page not found</h1>
        <p>The page you’re looking for doesn’t exist or has moved.</p>
        <Button to="/">Back to home</Button>
      </div>
    </Container>
  );
}

export default NotFoundPage;
