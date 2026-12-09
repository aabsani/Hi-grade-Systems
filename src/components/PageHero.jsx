import React, { useId } from "react";
import { FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";
import styles from "./PageHero.module.css";

/**
 * Shared dark-overlay hero banner with breadcrumb trail for inner pages.
 */
function PageHero({ title, image, titleId, breadcrumbs }) {
  const generatedId = useId();
  const headingId = titleId ?? generatedId;
  const trail = breadcrumbs ?? [{ label: "Home", to: "/" }, { label: title }];

  return (
    <section className={styles.hero} aria-labelledby={headingId}>
      <img
        className={styles.heroImage}
        src={image}
        alt=""
        aria-hidden="true"
      />
      <div className={styles.heroContent}>
        <h1 id={headingId}>{title}</h1>
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          {trail.map((item, index) => {
            const isLast = index === trail.length - 1;
            return (
              <React.Fragment key={item.label}>
                {index > 0 && <FaArrowRight aria-hidden="true" />}
                {!isLast && item.to ? (
                  <span>
                    <Link to={item.to}>{item.label}</Link>
                  </span>
                ) : (
                  <span aria-current={isLast ? "page" : undefined}>
                    {item.label}
                  </span>
                )}
              </React.Fragment>
            );
          })}
        </nav>
      </div>
    </section>
  );
}

export default PageHero;
