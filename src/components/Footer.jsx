import React from 'react';
import { Link } from 'react-router-dom';
import { FaArrowUp, FaInstagram, FaLinkedinIn } from 'react-icons/fa6';
import styles from './Footer.module.css';

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerGrid}>
        <div className={styles.location}>
          <h2>Our Location</h2>
          <p>No.1A Imo Crescent, Area 1, Garki, FCT Abuja</p>
        </div>
        <div className={styles.quickLinks}>
          <h2>Quick Links</h2>
          <ul>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
            <li><Link to="/projects">Projects</Link></li>
          </ul>
        </div>
        <div className={styles.workTogether}>
          <h2>Let Us Work Together</h2>
          <p>
            <a href="mailto:higradesystems@gmail.com">
              higradesystems@gmail.com
            </a>
          </p>
        </div>
        <div className={styles.callUs}>
          <h2>Call Us</h2>
          <p>
            <a href="tel:+2349059600327">+234 905 960 0327</a>
          </p>
          <p>
            <a href="tel:+2348033109576">+234 803 310 9576</a>
          </p>
        </div>
        <div className={styles.followUs}>
          <h2>Follow Us</h2>
          <p>
            <a
              className={styles.socialLink}
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedinIn aria-hidden="true" />
            </a>
            <a
              className={styles.socialLink}
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <FaInstagram aria-hidden="true" />
            </a>
          </p>
        </div>
      </div>
      <div className={styles.footerBottom}>
        <div className={styles.footerBrand}>
          <img
            className={styles.footerLogo}
            src="/images/logo.png"
            alt="Hi Grade Systems logo"
          />
          <p className={styles.companyName}>
            <span>Hi Grade</span> <span>Systems Limited</span>
          </p>
        </div>
        <div className={styles.copyright}>
          <p>
            &copy; {new Date().getFullYear()} Hi Grade Systems Limited. All
            rights reserved.
          </p>
          <button
            type="button"
            className={styles.backToHome}
            aria-label="Back to top"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <FaArrowUp aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
