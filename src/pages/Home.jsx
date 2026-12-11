import React from "react";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import styles from "./Home.module.css";

import { Swiper, SwiperSlide } from "swiper/react";
import { FaArrowRight } from "react-icons/fa";
import { Pagination, Navigation } from "swiper/modules";
import { Link } from "react-router-dom";

const SERVICES = [
  {
    title: "Real Estate",
    description:
      "We operate in different areas of real estate; we design, construct and manage projects. In other words, we build your dreams and bring them to reality.",
  },
  {
    title: "Fiscal Management",
    description:
      "In the sector of public finance and fiscal policy, our team of experts provide practical, results-driven advice on revenue planning, budgeting and policy design.",
  },
  {
    title: "Road Management",
    description:
      "We repair potholes and restore road surfaces to make journeys smoother and safer for motorists, because better roads protect lives and keep communities moving.",
  },
];

function Home() {
  return (
    <>
      {/* main section on homepage */}
      <section className={styles.home} id="home">
        {/* carousel slider */}
        <Swiper
          spaceBetween={30}
          centeredSlides={true}
          pagination={{ clickable: true }}
          navigation={true}
          loop={true}
          modules={[Pagination, Navigation]}
          className={styles.homeslider}
        >
          <SwiperSlide>
            <img
              src="/images/homepage-cover-cropped.JPG"
              alt="Hi Grade Systems Ltd headquarters and team in Abuja"
            />
          </SwiperSlide>
          <SwiperSlide>
            <img
              src="/images/realestate/wuye/wuye-front-perspective.jpeg"
              alt="HGS Wuye modern 3-bedroom residential apartments in Abuja"
            />
          </SwiperSlide>
        </Swiper>
        <div className={styles.overlay} aria-hidden="true" />
        {/* overlay content */}
        <div className={styles.homeoverlay}>
          <h1>Welcome to Hi Grade Systems Ltd</h1>
          <p>
            Your one-stop destination for graded quality real estate construction
            <br />
            &amp; fiscal management consultancy.
          </p>
          <Link to="/about" className={styles.btnHome}>
            <span>About Us</span>
            <FaArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Who we are section on homepage */}
      <section
        className={styles.aboutHomeLayout}
        aria-labelledby="about-home-title"
      >
        <div className={styles.container}>
          <div className={styles.innerWrapper}>
            <span className={styles.sectionEyebrow}>Who We Are</span>
            <h2 id="about-home-title">About Hi Grade Systems</h2>
            <p>
              Hi Grade Systems Ltd is an Abuja-based company delivering
              quality across three core areas: real estate construction, fiscal
              consultancy and road maintenance. We work nationally and are
              ready to take on projects anywhere in Nigeria.
            </p>
            <Link to="/about" className={styles.aboutCta}>
              <span>Learn More</span>
              <FaArrowRight aria-hidden="true" />
            </Link>
          </div>
          <div className={styles.aboutImageFrame}>
            <img
              src="/images/about-homepage-helmet.png"
              className={styles.aboutImage}
              alt="Hi Grade Systems construction professional holding a branded safety helmet"
            />
          </div>
        </div>
      </section>

      <section className={styles.servicesSection} aria-labelledby="services-title">
        <img
          className={styles.servicesBackground}
          src="/images/realestate/wuye/wuye-architects-impression.jpg"
          alt=""
          aria-hidden="true"
        />
        <div className={styles.servicesShade} aria-hidden="true" />
        <div className={styles.servicesContent}>
          <span className={styles.servicesEyebrow}>What We Do</span>
          <h2 className={styles.servicesTitle} id="services-title">
            Provide Solutions That Create Value.
          </h2>
          <div className={styles.servicesList}>
            {SERVICES.map(({ title, description }) => (
              <div className={styles.serviceItem} key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            ))}
          </div>
        </div>
        <div className={styles.servicesActions}>
          <Link to="/services" className={styles.servicesCta}>
            <span>Explore what we do</span>
            <FaArrowRight aria-hidden="true" />
          </Link>
          <Link to="/projects" className={styles.projectsCta}>
            <span>Explore Our Projects</span>
            <FaArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}

export default Home;
