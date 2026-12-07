
import React from 'react';
import { FaArrowRight } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import styles from './About.module.css';

function About() {
  return (
    <>
      <section className={styles.hero} aria-labelledby="about-title">
        <img
          className={styles.heroImage}
          src="/images/homepage-section-bg.jpg"
          alt=""
          aria-hidden="true"
        />
        <div className={styles.heroContent}>
          <h1 id="about-title">About Us</h1>
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <span><Link to="/">Home</Link></span>
            <FaArrowRight aria-hidden="true" />
            <span aria-current="page">About Us</span>
          </nav>
        </div>
      </section>
      <section className={styles.aboutContent} aria-labelledby="who-we-are">
        <div className={styles.aboutImageFrame}>
          <img
            className={styles.aboutImage}
            src="/images/homepage-cover.JPG"
            alt="Hi Grade Office Staff"
          />
        </div>
        <div className={styles.aboutCopy}>
          <h4>About Us</h4>
          <h2 id="who-we-are">Who We Are</h2>
          <p>
            Hi Grade Systems Ltd is an Abuja-based company delivering quality
            across three core areas: real estate construction, fiscal
            consultancy and road maintenance. We work nationally and are ready
            to take on projects anywhere in Nigeria.
          </p>
          <p>
            <strong>Real Estate Construction:</strong> We have completed five
            projects, from duplexes to terraces and apartments, built to last
            and delivered with care.
          </p>
          <p>
            <strong>Fiscal Consultancy:</strong> We have worked on fiscal policy
            for the Akwa Ibom, Kogi and Kano state governments, helping public
            institutions manage their finances with confidence.
          </p>
          <p>
            <strong>Road Maintenance:</strong> We have completed three stretches
            of road maintenance, including pothole filling and repairs, keeping
            roads safe and in good condition.
          </p>
        </div>
      </section>
    </>
  );
}

export default About;
