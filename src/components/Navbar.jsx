import { useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import styles from "./Navbar.module.css";

const NAV_ITEMS = [
  {
    label: "About Us",
    to: "/about",
    children: [
      { label: "Who We Are", to: "/about", end: true },
      { label: "Our Approach", to: "/our-approach" },
    ],
  },
  {
    label: "Projects",
    to: "/projects",
    children: [
      { label: "HGS Wuye", to: "/projects/hgs-wuye" },
      { label: "HGS Life Camp", to: "/projects/hgs-life-camp" },
      { label: "HGS Dakibiyu", to: "/projects/hgs-dakibiyu" },
    ],
  },
  { label: "Services", to: "/services" },
  { label: "Contact Us", to: "/contact" },
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const previousScrollY = useRef(0);
  const navRef = useRef(null);
  const lastPointerType = useRef("mouse");
  const { pathname } = useLocation();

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

  useEffect(() => {
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    if (hidden) {
      setOpenDropdown(null);
    }
  }, [hidden]);

  useEffect(() => {
    if (!openDropdown) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpenDropdown(null);
      }
    };

    const handlePointerDown = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setOpenDropdown(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [openDropdown]);

  return (
    <nav
      ref={navRef}
      className={`${styles.navbar} ${scrolled ? styles.navbarScrolled : ""} ${
        hidden ? styles.navbarHidden : ""
      }`}
    >
      <NavLink to="/" aria-label="Hi Grade Systems Home">
        <img
          src="/images/logo.png"
          alt="Hi Grade Systems Ltd logo"
          className={styles.logo}
        />
      </NavLink>

      <ul className={styles.navLinks}>
        {NAV_ITEMS.map((item) => {
          if (!item.children) {
            return (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `${styles.navItem} ${isActive ? styles.navItemActive : ""}`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            );
          }

          const isOpen = openDropdown === item.label;
          const isChildActive = item.children.some(
            (child) => child.to === pathname,
          );

          return (
            <li
              key={item.to}
              className={styles.navDropdown}
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") {
                  setOpenDropdown(item.label);
                }
              }}
              onPointerLeave={(event) => {
                if (event.pointerType === "mouse") {
                  setOpenDropdown(null);
                }
              }}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                  setOpenDropdown(null);
                }
              }}
            >
              <div className={styles.navDropdownTrigger}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `${styles.navItem} ${
                      isActive || isChildActive ? styles.navItemActive : ""
                    }`
                  }
                  onPointerDown={(event) => {
                    lastPointerType.current = event.pointerType;
                  }}
                  onKeyDown={() => {
                    lastPointerType.current = "keyboard";
                  }}
                  onClick={(event) => {
                    const isTouch =
                      lastPointerType.current === "touch" ||
                      lastPointerType.current === "pen";
                    lastPointerType.current = "mouse";

                    if (isTouch && !isOpen) {
                      event.preventDefault();
                      setOpenDropdown(item.label);
                      return;
                    }

                    setOpenDropdown(null);
                  }}
                >
                  {item.label}
                </NavLink>
                <button
                  type="button"
                  className={styles.dropdownToggle}
                  aria-haspopup="true"
                  aria-expanded={isOpen}
                  aria-label={`Toggle ${item.label} menu`}
                  onClick={() => setOpenDropdown(isOpen ? null : item.label)}
                >
                  <span
                    className={`${styles.dropdownArrow} ${
                      isOpen ? styles.dropdownArrowOpen : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </div>
              <ul
                className={`${styles.dropdownMenu} ${
                  isOpen ? styles.dropdownMenuOpen : ""
                }`}
              >
                {item.children.map((child) => (
                  <li key={child.to}>
                    <NavLink
                      to={child.to}
                      end={child.end}
                      className={({ isActive }) =>
                        `${styles.dropdownLink} ${
                          isActive ? styles.dropdownLinkActive : ""
                        }`
                      }
                      onClick={() => setOpenDropdown(null)}
                    >
                      {child.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export default Navbar;
