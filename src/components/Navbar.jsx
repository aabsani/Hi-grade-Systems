import { useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import styles from "./Navbar.module.css";

const MOBILE_QUERY = "(max-width: 768px)";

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
      { label: "All Projects", to: "/projects", end: true },
      { label: "HGS Wuye", to: "/projects/hgs-wuye" },
      { label: "HGS Life Camp", to: "/projects/hgs-life-camp" },
      { label: "HGS Dakibiyu", to: "/projects/hgs-dakibiyu" },
    ],
  },
  { label: "Services", to: "/services" },
  { label: "Contact Us", to: "/contact" },
];

function getIsMobile() {
  return typeof window !== "undefined" && window.matchMedia(MOBILE_QUERY).matches;
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(getIsMobile);

  const previousScrollY = useRef(0);
  const navRef = useRef(null);
  const menuToggleRef = useRef(null);
  const lastPointerType = useRef("mouse");
  const menuOpenRef = useRef(false);
  const { pathname } = useLocation();

  menuOpenRef.current = menuOpen;

  const closeAll = () => {
    setOpenDropdown(null);
    setMenuOpen(false);
  };

  // Track the mobile breakpoint and reset the mobile menu when leaving it.
  useEffect(() => {
    const mediaQuery = window.matchMedia(MOBILE_QUERY);
    const handleChange = (event) => {
      setIsMobile(event.matches);
      if (!event.matches) {
        setMenuOpen(false);
      }
      setOpenDropdown(null);
    };

    setIsMobile(mediaQuery.matches);
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  // Change navbar appearance on scroll and hide it while scrolling down.
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 50);

      if (menuOpenRef.current || currentScrollY <= 50) {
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
    closeAll();
  }, [pathname]);

  useEffect(() => {
    if (hidden) {
      closeAll();
    }
  }, [hidden]);

  // Close desktop dropdowns on Escape or outside clicks.
  useEffect(() => {
    if (!openDropdown || menuOpen) return;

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
  }, [openDropdown, menuOpen]);

  // Lock page scroll and support Escape while the mobile menu is open.
  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeAll();
        menuToggleRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const navClassName = [
    styles.navbar,
    scrolled ? styles.navbarScrolled : "",
    hidden ? styles.navbarHidden : "",
    menuOpen ? styles.navbarMenuOpen : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      <nav ref={navRef} className={navClassName} aria-label="Main navigation">
        <NavLink
          to="/"
          aria-label="Hi Grade Systems Home"
          className={styles.logoLink}
          onClick={closeAll}
        >
          <img
            src="/images/logo.png"
            alt="Hi Grade Systems Ltd logo"
            className={styles.logo}
          />
        </NavLink>

        <button
          ref={menuToggleRef}
          type="button"
          className={`${styles.menuToggle} ${
            menuOpen ? styles.menuToggleOpen : ""
          }`}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => {
            setOpenDropdown(null);
            setMenuOpen((open) => !open);
          }}
        >
          <span className={styles.menuToggleBar} aria-hidden="true" />
          <span className={styles.menuToggleBar} aria-hidden="true" />
          <span className={styles.menuToggleBar} aria-hidden="true" />
        </button>

        <ul
          id="primary-navigation"
          className={`${styles.navLinks} ${menuOpen ? styles.navLinksOpen : ""}`}
        >
          {NAV_ITEMS.map((item) => {
            if (!item.children) {
              return (
                <li key={item.to} className={styles.navItemRow}>
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      `${styles.navItem} ${isActive ? styles.navItemActive : ""}`
                    }
                    onClick={closeAll}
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
            const submenuId = `submenu-${item.to.replace(/\W+/g, "")}`;

            return (
              <li
                key={item.to}
                className={`${styles.navItemRow} ${styles.navDropdown}`}
                onPointerEnter={(event) => {
                  if (!isMobile && event.pointerType === "mouse") {
                    setOpenDropdown(item.label);
                  }
                }}
                onPointerLeave={(event) => {
                  if (!isMobile && event.pointerType === "mouse") {
                    setOpenDropdown(null);
                  }
                }}
                onBlur={(event) => {
                  if (
                    !isMobile &&
                    !event.currentTarget.contains(event.relatedTarget)
                  ) {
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
                      // In the mobile menu, parent rows act as accordion toggles.
                      if (isMobile) {
                        event.preventDefault();
                        setOpenDropdown(isOpen ? null : item.label);
                        return;
                      }

                      const isTouch =
                        lastPointerType.current === "touch" ||
                        lastPointerType.current === "pen";
                      lastPointerType.current = "mouse";

                      if (isTouch && !isOpen) {
                        event.preventDefault();
                        setOpenDropdown(item.label);
                        return;
                      }

                      closeAll();
                    }}
                  >
                    {item.label}
                  </NavLink>
                  <button
                    type="button"
                    className={styles.dropdownToggle}
                    aria-haspopup="true"
                    aria-expanded={isOpen}
                    aria-controls={submenuId}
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
                  id={submenuId}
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
                        onClick={closeAll}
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

      {menuOpen && (
        <div
          className={styles.menuBackdrop}
          aria-hidden="true"
          onClick={closeAll}
        />
      )}
    </>
  );
}

export default Navbar;
