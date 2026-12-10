import { useState } from 'react';
import { FaArrowRight, FaExpand, FaImages } from 'react-icons/fa6';
import { Link, useSearchParams } from 'react-router-dom';
import Lightbox from '../components/Lightbox';
import PageHero from '../components/PageHero';
import {
  REAL_ESTATE_PROJECTS,
  ROAD_MAINTENANCE_PORTFOLIO,
} from '../data/projects';
import { useScrollReveal } from '../hooks/useScrollReveal';
import styles from './Projects.module.css';

const FILTERS = [
  { id: 'all', label: 'All Projects' },
  {
    id: 'real-estate',
    label: `Real Estate`,
  },
  {
    id: 'road-maintenance',
    label: 'Road Maintenance',
  },
];

const VALID_CATEGORIES = new Set(['real-estate', 'road-maintenance']);

function Projects() {
  const pageRef = useScrollReveal();
  const [searchParams, setSearchParams] = useSearchParams();
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const rawCategory = searchParams.get('category');
  const filter = VALID_CATEGORIES.has(rawCategory) ? rawCategory : 'all';

  const handleFilterChange = (nextFilter) => {
    if (nextFilter === 'all') {
      setSearchParams({}, { replace: true });
    } else {
      setSearchParams({ category: nextFilter }, { replace: true });
    }
  };

  const showRealEstate = filter === 'all' || filter === 'real-estate';
  const showRoadMaintenance =
    filter === 'all' || filter === 'road-maintenance';

  return (
    <div ref={pageRef}>
      <PageHero
        title="Our Projects"
        titleId="projects-page-title"
        image="/images/realestate/wuye/wuye-front-perspective.jpeg"
      />

      <section
        className={styles.introSection}
        aria-labelledby="projects-intro-heading"
      >
        <div className={styles.introGrid}>
          <div className={styles.introHeader} data-reveal="left">
            <p className={styles.eyebrow}>Our Portfolio</p>
            <h2 id="projects-intro-heading" className={styles.introHeading}>
              Executed Developments &amp; <span>Infrastructure Work.</span>
            </h2>
          </div>

          <div className={styles.introBody} data-reveal="right">
            <p>
              Explore our portfolio across residential construction and road
              rehabilitation– ranging from modern apartments, duplexes, and terraces in
              Abuja to targeted infrared asphalt restoration across busy urban
              corridors.
            </p>
            <div
              className={styles.filterBar}
              role="group"
              aria-label="Filter project categories"
            >
              {FILTERS.map((item) => {
                const isActive = filter === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={isActive}
                    className={`${styles.filterBtn} ${
                      isActive ? styles.filterBtnActive : ''
                    }`}
                    onClick={() => handleFilterChange(item.id)}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {showRealEstate && (
        <section
          className={styles.realEstateSection}
          aria-labelledby="real-estate-portfolio-heading"
        >
          <div className={styles.sectionInner}>
            <div className={styles.sectionHeader}>
              <div>
                <p className={styles.eyebrow}>Real Estate Construction</p>
                <h2
                  id="real-estate-portfolio-heading"
                  className={styles.sectionHeading}
                >
                  Residential Developments
                </h2>
              </div>
              <p className={styles.sectionNote}>
                Select a development to view full specifications and photo
                gallery.
              </p>
            </div>

            <div className={styles.realEstateGrid}>
              {REAL_ESTATE_PROJECTS.map((project) => {
                const isOngoing = project.status === 'Ongoing';
                return (
                  <article key={project.slug} className={styles.projectCard}>
                    <Link
                      to={project.path}
                      className={styles.cardMediaLink}
                      aria-label={`View ${project.title} gallery`}
                    >
                      <img
                        src={project.cover}
                        alt={project.title}
                        loading="lazy"
                        className={styles.cardImage}
                      />
                      <span
                        className={`${styles.statusPill} ${
                          isOngoing
                            ? styles.statusOngoing
                            : styles.statusCompleted
                        }`}
                      >
                        {project.status}
                      </span>
                      <span className={styles.photoCountPill}>
                        <FaImages aria-hidden="true" />
                        <span>{project.gallery.length} Photos</span>
                      </span>
                    </Link>

                    <div className={styles.cardBody}>
                      <p className={styles.cardLocation}>{project.location}</p>
                      <h3 className={styles.cardTitle}>{project.title}</h3>
                      <p className={styles.cardScale}>{project.scale}</p>
                      <p className={styles.cardSummary}>{project.summary}</p>
                      <Link to={project.path} className={styles.cardLink}>
                        <span>View Project &amp; Gallery</span>
                        <FaArrowRight aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {showRoadMaintenance && (
        <section
          className={styles.roadSection}
          aria-labelledby="road-portfolio-heading"
        >
          <div className={styles.roadPanel}>
            <div className={styles.roadTopGrid}>
              <div className={styles.roadHeader}>
                <p className={styles.roadEyebrow}>Infrastructure &amp; Roads</p>
                <h2 id="road-portfolio-heading" className={styles.roadHeading}>
                  {ROAD_MAINTENANCE_PORTFOLIO.title}
                </h2>
                <p className={styles.roadSummary}>
                  {ROAD_MAINTENANCE_PORTFOLIO.summary}
                </p>
              </div>

              <ul
                className={styles.corridorsList}
                aria-label="Restored road corridors"
              >
                {ROAD_MAINTENANCE_PORTFOLIO.corridors.map((corridor) => (
                  <li key={corridor.name} className={styles.corridorChip}>
                    <span
                      className={styles.corridorDot}
                      aria-hidden="true"
                    />
                    <div>
                      <strong className={styles.corridorName}>
                        {corridor.name}
                      </strong>
                      <p className={styles.corridorDetail}>{corridor.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.roadGalleryHeader}>
              <h3 className={styles.roadGalleryTitle}>
                Field Operations &amp; Equipment Gallery
              </h3>
              <p className={styles.roadGalleryHint}>
                Click any photo to view full size
              </p>
            </div>

            <div className={styles.roadGalleryGrid}>
              {ROAD_MAINTENANCE_PORTFOLIO.gallery.map((photo, index) => (
                <button
                  key={photo.src}
                  type="button"
                  className={styles.roadTile}
                  aria-label={`View ${photo.caption || photo.alt}`}
                  onClick={() => setLightboxIndex(index)}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className={styles.roadImage}
                  />
                  <span className={styles.roadExpand} aria-hidden="true">
                    <FaExpand />
                  </span>
                  <span className={styles.roadCaption}>{photo.caption}</span>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      <section
        className={styles.ctaSection}
        aria-labelledby="projects-cta-heading"
      >
        <div className={styles.ctaBanner} data-reveal="up">
          <div className={styles.ctaContent}>
            <p className={styles.eyebrow}>Start a Project</p>
            <h2 id="projects-cta-heading" className={styles.ctaHeading}>
              Planning a Development or Interested in a Partnership?
            </h2>
            <p className={styles.ctaText}>
              Partner with Hi Grade Systems Ltd for disciplined engineering,
              transparent delivery, and lasting value across Nigeria.
            </p>
          </div>
          <div className={styles.ctaActions}>
            <Link to="/contact" className={styles.ctaPrimary}>
              <span>Reach Out</span>
              <FaArrowRight aria-hidden="true" />
            </Link>
            <Link to="/services" className={styles.ctaSecondary}>
              <span>Explore Services</span>
            </Link>
          </div>
        </div>
      </section>

      <Lightbox
        images={ROAD_MAINTENANCE_PORTFOLIO.gallery}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}

export default Projects;
