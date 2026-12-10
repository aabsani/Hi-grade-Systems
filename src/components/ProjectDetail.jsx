import { useState } from 'react';
import { FaArrowRight, FaCheck, FaExpand } from 'react-icons/fa6';
import { Link } from 'react-router-dom';
import { REAL_ESTATE_PROJECTS } from '../data/projects';
import { useScrollReveal } from '../hooks/useScrollReveal';
import Lightbox from './Lightbox';
import PageHero from './PageHero';
import styles from './ProjectDetail.module.css';

function ProjectDetail({ project }) {
  const pageRef = useScrollReveal();
  const [lightboxIndex, setLightboxIndex] = useState(null);

  if (!project) return null;

  const otherProjects = REAL_ESTATE_PROJECTS.filter(
    (item) => item.slug !== project.slug,
  );
  const isOngoing = project.status === 'Ongoing';

  return (
    <div ref={pageRef}>
      <PageHero
        title={project.title}
        titleId={`${project.slug}-title`}
        image={project.cover}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Projects', to: '/projects' },
          { label: project.title },
        ]}
      />

      <section className={styles.specsSection} aria-label="Project specifications">
        <dl className={styles.specsStrip} data-reveal="up">
          <div className={styles.specItem}>
            <dt>Location</dt>
            <dd>{project.location}</dd>
          </div>
          <div className={styles.specItem}>
            <dt>Property Type</dt>
            <dd>{project.type}</dd>
          </div>
          <div className={styles.specItem}>
            <dt>Scale</dt>
            <dd>{project.scale}</dd>
          </div>
          <div className={styles.specItem}>
            <dt>Status</dt>
            <dd>
              <span
                className={`${styles.statusBadge} ${
                  isOngoing ? styles.statusOngoing : styles.statusCompleted
                }`}
              >
                {project.status}
              </span>
            </dd>
          </div>
        </dl>
      </section>

      <section
        className={styles.overviewSection}
        aria-labelledby={`${project.slug}-overview-heading`}
      >
        <div className={styles.overviewGrid}>
          <div className={styles.overviewCopy} data-reveal="left">
            <p className={styles.eyebrow}>Project Overview</p>
            <h2
              id={`${project.slug}-overview-heading`}
              className={styles.overviewHeading}
            >
              {project.title}
            </h2>
            <p className={styles.summary}>{project.summary}</p>
            <div className={styles.overviewActions}>
              {/* <Link to="/contact" className={styles.primaryBtn}>
                <span>Inquire About This Project</span>
                <FaArrowRight aria-hidden="true" />
              </Link> */}
              <Link to="/projects" className={styles.secondaryBtn}>
                <span>Back to All Projects</span>
              </Link>
            </div>
          </div>

          <div className={styles.highlightsCard} data-reveal="right">
            <h3 className={styles.highlightsTitle}>Key Highlights</h3>
            <ul className={styles.highlightsList}>
              {project.highlights.map((item) => (
                <li key={item} className={styles.highlightItem}>
                  <FaCheck className={styles.checkIcon} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section
        className={styles.gallerySection}
        aria-labelledby={`${project.slug}-gallery-heading`}
      >
        <div className={styles.galleryInner}>
          <div className={styles.galleryHeader} data-reveal="up">
            <div>
              <p className={styles.eyebrow}>Project Gallery</p>
              <h2
                id={`${project.slug}-gallery-heading`}
                className={styles.galleryHeading}
              >
                Visual Showcase
              </h2>
            </div>
            <p className={styles.photoCount}>
              {project.gallery.length} Photos &middot; Click any image to expand
            </p>
          </div>

          <div className={styles.galleryGrid}>
            {project.gallery.map((photo, index) => (
              <button
                key={photo.src}
                type="button"
                className={`${styles.galleryTile} ${
                  index === 0 && project.gallery.length >= 4
                    ? styles.galleryFeatured
                    : ''
                }`}
                aria-label={`View ${photo.caption || photo.alt}`}
                onClick={() => setLightboxIndex(index)}
                data-reveal="up"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className={styles.galleryImage}
                />
                <span className={styles.expandBadge} aria-hidden="true">
                  <FaExpand />
                </span>
                <span className={styles.tileCaption}>{photo.caption}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section
        className={styles.moreSection}
        aria-labelledby={`${project.slug}-more-heading`}
      >
        <div className={styles.moreInner}>
          <div className={styles.moreHeader} data-reveal="up">
            <p className={styles.eyebrow}>Continue Exploring</p>
            <h2 id={`${project.slug}-more-heading`} className={styles.moreHeading}>
              Other Real Estate Developments
            </h2>
          </div>

          <div className={styles.moreGrid}>
            {otherProjects.map((item) => (
              <Link
                key={item.slug}
                to={item.path}
                className={styles.moreCard}
                data-reveal="up"
              >
                <img
                  src={item.cover}
                  alt={item.title}
                  loading="lazy"
                  className={styles.moreImage}
                />
                <div className={styles.moreInfo}>
                  <p className={styles.moreLocation}>{item.location}</p>
                  <h3 className={styles.moreTitle}>{item.title}</h3>
                  <p className={styles.moreScale}>{item.scale}</p>
                  <span className={styles.moreLink}>
                    <span>View Project</span>
                    <FaArrowRight aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Lightbox
        images={project.gallery}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}

export default ProjectDetail;
