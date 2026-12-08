import { FaArrowRight } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import styles from './OurApproach.module.css';

function OurApproach() {
  return (
    <section className={styles.hero} aria-labelledby="our-approach-title">
      <img
        className={styles.heroImage}
        src="/images/DSC_5622.JPG"
        alt=""
        aria-hidden="true"
      />
      <div className={styles.heroContent}>
        <h1 id="our-approach-title">Our Approach</h1>
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <span><Link to="/">Home</Link></span>
          <FaArrowRight aria-hidden="true" />
          <span aria-current="page">Our Approach</span>
        </nav>
      </div>
    </section>
  );
}

export default OurApproach;