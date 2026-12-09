import { FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";
import styles from "./NotFound.module.css";

function NotFound() {
  return (
    <section className={styles.wrapper} aria-labelledby="not-found-title">
      <div className={styles.card}>
        <p className={styles.code}>404</p>
        <h1 id="not-found-title" className={styles.title}>
          Page Not Found
        </h1>
        <p className={styles.message}>
          The page you are looking for does not exist or may have been moved.
        </p>
        <Link to="/" className={styles.homeLink}>
          <span>Back to Home</span>
          <FaArrowRight aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

export default NotFound;
