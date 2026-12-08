
import React from 'react';
import { FaArrowRight } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import styles from './About.module.css';

function About() {
  const pageRef = React.useRef(null);

  React.useEffect(() => {
    if (!pageRef.current) return;

    const elements = pageRef.current.querySelectorAll('[data-reveal]');

    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => {
        element.classList.add(styles.revealVisible);
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.revealVisible);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 },
    );

    elements.forEach((element) => {
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <main ref={pageRef}>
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
        <div className={styles.aboutImageFrame} data-reveal="left">
          <img
            className={styles.aboutImage}
            src="/images/homepage-cover.JPG"
            alt="Hi Grade Office Staff"
          />
        </div>
        <div className={styles.aboutCopy} data-reveal="right">
          <h4>About Us</h4>
          <h2 id="who-we-are">Who We Are</h2>
          <p>
            Hi Grade Systems Ltd is an Abuja-based company delivering quality
            across three core areas: real estate construction, fiscal
            consultancy and road maintenance. We work nationally and are ready
            to take on projects anywhere in Nigeria.
          </p>
          <p>
            <strong>Real Estate Construction:</strong> Design it. Manage it. Build it. Hi Grade Systems takes your real estate 
            project from concept to completion, with five delivered projects, from duplexes to terraces and apartments, 
            and a reputation for quality that stands on solid ground.
          </p>
          <p>
            <strong>Fiscal Consultancy:</strong> We help governments and organisations manage public finances. A key part of our work is helping states improve their Internally Generated Revenue (IGR). 
            We identify revenue gaps, strengthen collection systems, and recommend/advice policies that increase revenue without overburdening citizens or businesses.
          </p>
          <p>
            <strong>Road Maintenance:</strong> We provide comprehensive road maintenance services, including pothole filling and repairs. Using our all-in-one infrared asphalt road 
            maintenance machine, we can repair potholes and cracks in a single pass, making roads safer and more durable.
          </p>
        </div>
      </section>
      <div className={styles.sectionDivider} aria-hidden="true">
        <span />
      </div>
      <section className={styles.ethos} aria-labelledby="mission-vision">
        <h4 className={styles.ethosEyebrow} data-reveal="up">Our Ethos</h4>
        <h1 id="mission-vision" className={styles.ethosHeading} data-reveal="up">Mission &amp; Vision</h1>
        <div className={styles.ethosGrid}>
          <article className={styles.missionCard} data-reveal="left">
            <span className={styles.cardNumber} aria-hidden="true">01</span>
            <h2>Mission</h2>
            <p>
              To deliver unparalleled outcomes through a team of highly experienced
              experts in public finance, monetary and fiscal policy, and in real
              estate design, project management and construction; backed by
              state-of-the-art technology and committed to the satisfaction of
              every client.
            </p>
          </article>
          <article className={styles.visionCard} data-reveal="right">
            <span className={styles.cardNumber} aria-hidden="true">02</span>
            <h2>Vision</h2>
            <p>
              To be Nigeria's topmost consultants in public policy, especially
              public finance and fiscal policy, and a leading name in real estate
              construction known for quality design and delivery.
            </p>
          </article>
        </div>
      </section>
      <div className={styles.sectionDivider} aria-hidden="true">
        <span />
      </div>
      <section className={styles.team} aria-labelledby="team-heading">
        <h4 className={styles.teamEyebrow} data-reveal="up">Our Team</h4>
        <h1 id="team-heading" className={styles.teamHeading} data-reveal="up">Meet Our Team</h1>

        <article className={styles.ceoCard} data-reveal="up">
          <div className={styles.ceoImageFrame}>
            <img
              className={styles.ceoImage}
              src="/team/ceo.png"
              alt="Alh. Abdullahi S. Maiunguwa"
            />
          </div>
          <div className={styles.ceoInfo}>
            <h3 className={styles.memberRole}>MD / CEO</h3>
            <h2 className={styles.memberName}>Alh. Abdullahi S. Maiunguwa</h2>
            <p className={styles.ceoDescription}>
              With over 30 years in the public civil service, our CEO brings
              deep, firsthand knowledge of how Nigeria's public finances work.
              He retired from the Revenue Mobilisation, Allocation and Fiscal
              Commission (RMAFC) as Director of Allocation, where he helped shape
              how national revenue is shared across the federation.
            </p>
            <p className={styles.ceoDescription}>
              Today, he serves as Hi Grade Systems' lead public finance analyst
              and revenue specialist. He has chaired and participated in several
              government Federation Account Allocation Committee (FAAC)
              committees, applying that experience to every client engagement.
            </p>
          </div>
        </article>

        <div className={styles.teamGrid}>
          <article className={styles.teamCard} data-reveal="up">
            <img
              className={styles.memberImage}
              src="/team/data-analyst.png"
              alt="Nasir Sufi"
            />
            <div className={styles.memberInfo}>
              <h3 className={styles.memberRole}>Data Analyst</h3>
              <h2 className={styles.memberName}>Nasir Sufi, MCPN</h2>
            </div>
          </article>
          <article className={styles.teamCard} data-reveal="up">
            <img
              className={styles.memberImage}
              src="/team/admin-manager.png"
              alt="Nasir Sani"
            />
            <div className={styles.memberInfo}>
              <h3 className={styles.memberRole}>Admin Manager</h3>
              <h2 className={styles.memberName}>Nasir Sani</h2>
            </div>
          </article>
          <article className={styles.teamCard} data-reveal="up">
            <img
              className={styles.memberImage}
              src="/team/project-manager.png"
              alt="Abdulwahab Sani"
            />
            <div className={styles.memberInfo}>
              <h3 className={styles.memberRole}>Project Manager</h3>
              <h2 className={styles.memberName}>Abdulwahab Sani</h2>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}

export default About;
