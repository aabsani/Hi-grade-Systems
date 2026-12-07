
import React from 'react';
import { Link } from 'react-router-dom';
import { FaArrowUp, FaInstagram, FaLinkedinIn } from 'react-icons/fa6';
import styles from './Footer.module.css';

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerGrid}>
        <div className={styles.location}>
          <h1>Our Location</h1>
          <p>No.1A Imo Crescent, Area 1, Garki, FCT Abuja</p>
        </div>
        <div className={styles.quickLinks}>
          <h1>Quick Links</h1>
          <ul>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
            <li><Link to="/projects">Projects</Link></li>
          </ul>
        </div>
        <div className={styles.workTogether}>
          <h1>Let Us Work Together</h1>
          <p>
            <a href="mailto:higradesystems@gmail.com">
              higradesystems@gmail.com
            </a>
          </p>
        </div>
        <div className={styles.callUs}>
          <h1>Call Us</h1>
          <p>+234 905 960 0327</p>
        </div>
        <div className={styles.followUs}>
          <h1>Follow Us</h1>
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
            alt="Hi-Grade Systems logo"
          />
          <h1 className={styles.companyName}>
            <span>Hi-Grade</span> <span>Systems Limited</span>
          </h1>
        </div>
        <div className={styles.copyright}>
          <p>
            &copy; {new Date().getFullYear()} Hi-Grade Systems Limited. All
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
