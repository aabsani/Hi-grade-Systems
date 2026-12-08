import styles from "./Navbar.module.css";

import React from "react";
import { useState, useEffect, useRef } from "react";

import { FaFacebookF, FaInstagram, FaXTwitter } from "react-icons/fa6";
import { NavLink } from "react-router-dom";

function Navbar() {
  // handle navbar scrolling state
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  // handle dropdown menu state for about us on homepage
  const [aboutMenuOpen, setAboutMenuOpen] = useState(false);
  const [projectsMenuOpen, setProjectsMenuOpen] = useState(false);

  const previousScrollY = useRef(0);

  // useEffect for listening to scrolling event, to change navbar appearance
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 50);

      if (currentScrollY <= 50) {
        setHidden(false);
      } else if (currentScrollY > previousScrollY.current) {
        setHidden(true);
      } else if (currentScrollY < previousScrollY.current) {
        setHidden(false);
      }

      previousScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`${styles.navbar} ${scrolled ? styles.navbarScrolled : ""} ${
        hidden ? styles.navbarHidden : ""
      }`}
    >
      <NavLink to="/">
        <img src="/images/logo.png" alt="logo" className={styles.logo} />
      </NavLink>

      <ul className={styles.navLinks}>
        {/* list for the dropdown box when hover over about us */}
        <li
          className={styles.navDropdown}
          onMouseEnter={() => setAboutMenuOpen(true)}
          onMouseLeave={() => setAboutMenuOpen(false)}
          onFocus={() => setAboutMenuOpen(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setAboutMenuOpen(false);
            }
          }}
        >
          <NavLink
            to="/about"
            className={styles.navItem}
            aria-haspopup="true"
            aria-expanded={aboutMenuOpen}
          >
            About Us
            <span
              className={`${styles.dropdownArrow} ${
                aboutMenuOpen ? styles.dropdownArrowOpen : ""
              }`}
              aria-hidden="true"
            />
          </NavLink>
          <ul
            className={`${styles.dropdownMenu} ${
              aboutMenuOpen ? styles.dropdownMenuOpen : ""
            }`}
          >
            <li>
              <NavLink
                to="/about"
                className={styles.dropdownLink}
                onClick={() => setAboutMenuOpen(false)}
              >
                Who We Are
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/our-approach"
                className={styles.dropdownLink}
                onClick={() => setAboutMenuOpen(false)}
              >
                Our Approach
              </NavLink>
            </li>
          </ul>
        </li>
        <li
          className={styles.navDropdown}
          onMouseEnter={() => setProjectsMenuOpen(true)}
          onMouseLeave={() => setProjectsMenuOpen(false)}
          onFocus={() => setProjectsMenuOpen(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setProjectsMenuOpen(false);
            }
          }}
        >
          <NavLink
            to="/projects"
            className={styles.navItem}
            aria-haspopup="true"
            aria-expanded={projectsMenuOpen}
          >
            Projects
            <span
              className={`${styles.dropdownArrow} ${
                projectsMenuOpen ? styles.dropdownArrowOpen : ""
              }`}
              aria-hidden="true"
            />
          </NavLink>
          <ul
            className={`${styles.dropdownMenu} ${
              projectsMenuOpen ? styles.dropdownMenuOpen : ""
            }`}
          >
            <li>
              <NavLink
                to="/projects/hgs-wuye"
                className={styles.dropdownLink}
                onClick={() => setProjectsMenuOpen(false)}
              >
                HGS Wuye
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/projects/hgs-life-camp"
                className={styles.dropdownLink}
                onClick={() => setProjectsMenuOpen(false)}
              >
                HGS Life Camp
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/projects/hgs-dakibiyu"
                className={styles.dropdownLink}
                onClick={() => setProjectsMenuOpen(false)}
              >
                HGS Dakibiyu
              </NavLink>
            </li>
          </ul>
        </li>
        <li>
          <NavLink to="/services" className={styles.navItem}>
            Services
          </NavLink>
        </li>
        {/* <li>
          <NavLink to="/gallery" className="nav-item">
            Gallery
          </NavLink>
        </li> */}
        <li>
          <NavLink to="/contact" className={styles.navItem}>
            Contact Us
          </NavLink>
        </li>
      </ul>

      {/* <div className={styles.socialIcons}>
        <a
          href="https://facebook.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaFacebookF size={12} />
        </a>
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaInstagram size={12} />
        </a>
        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
          <FaXTwitter size={12} />
        </a>
      </div> */}
    </nav>
  );
}

export default Navbar;
