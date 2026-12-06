import React from "react";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import styles from "./Home.module.css";

import { Swiper, SwiperSlide } from "swiper/react";
import { FaArrowRight } from "react-icons/fa";


import { Pagination, Navigation } from "swiper/modules";
import { Link } from "react-router-dom";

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
            <img src="/images/homepage-cover-cropped.JPG" alt="Slide 1" />
          </SwiperSlide>
          <SwiperSlide>
            <img src="/images/background-cover.jpeg" alt="Slide 2" />
          </SwiperSlide>
        </Swiper>
        <div className={styles.overlay}></div> {/* ← dark overlay */}
        {/* overlay content */}
        <div className={styles.homeoverlay}>
          <h1>Welcome to Hi-Grade Systems Ltd</h1>
          <p>
            Your one-stop destination for graded quality real estate construction 
            <br />
            & fiscal management consultancy.
          </p>
          <Link to="/about">
            <button className={styles.btnHome}>
              <div className={styles.homeAbout}>About Us</div>
              <div>
                <FaArrowRight />
              </div>
            </button>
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
            <h2 id="about-home-title">About Hi-Grade Systems</h2>
            <p>
              Hi-Grade Systems Ltd is an Abuja-based company delivering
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
              alt="Hi-Grade Systems construction professional holding a branded safety helmet"
            />
          </div>
        </div>
      </section>

      <section className={styles.servicesSection} aria-labelledby="services-title">
        <img
          className={styles.servicesBackground}
          src="/images/homepage-section-bg.jpg"
          alt=""
          aria-hidden="true"
        />
        <div className={styles.servicesShade} aria-hidden="true" />
        <div className={styles.servicesContent}>
          <span className={styles.servicesEyebrow}>What We Do</span>
          <h1 className={styles.servicesTitle} id="services-title">
            Provide Solutions That Create Value.
          </h1>
          <div className={styles.servicesList}>
            <div className={styles.serviceItem}>
              <span>Real Estate</span>
              <p>
                We operate in different areas of real estate; we design,
                construct and manage projects. In other words, we build your
                dreams and bring them to reality.
              </p>
            </div>
            <div className={styles.serviceItem}>
              <span>Fiscal Management</span>
              <p>
                In the sector of public finance and fiscal policy, our team of
                experts provide practical, results-driven advice on revenue
                planning, budgeting and policy design.
              </p>
            </div>
            <div className={styles.serviceItem}>
              <span>Road Management</span>
              <p>
                We repair potholes and restore road surfaces to make journeys
                smoother and safer for motorists, because better roads protect
                lives and keep communities moving.
              </p>
            </div>
          </div>
        </div>
        <Link to="/what-we-do" className={styles.servicesCta}>
          <span>Explore what we do</span>
          <FaArrowRight aria-hidden="true" />
        </Link>
      </section>
    </>
  );
}

export default Home;
