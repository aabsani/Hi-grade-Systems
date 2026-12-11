import {
  FaArrowRight,
  FaBuilding,
  FaCheck,
  FaLandmark,
  FaRoad,
} from 'react-icons/fa6';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import { useScrollReveal } from '../hooks/useScrollReveal';
import styles from './Services.module.css';

const SERVICES = [
  {
    id: 'fiscal-consultancy',
    number: '01',
    shortTitle: 'Fiscal Consultancy',
    title: 'Fiscal Consultancy & Public Finance Advisory',
    icon: FaLandmark,
    theme: 'light',
    tagline:
      'Revenue and fiscal policy advisory for state governments and public institutions.',
    overview:
      "Navigating Nigeria's intergovernmental fiscal architecture requires more than theory—it demands proven institutional mastery. Led by our CEO— Alh. Abdullahi Maiunguwa— a retired Director of Allocation from the Revenue Mobilisation Allocation and Fiscal Commission (RMAFC) with over 30 years in the public civil service and extensive leadership chairing and serving on FAAC committees—we help governments strengthen revenue flows, safeguard statutory entitlements, and build sustainable fiscal frameworks.",
    capabilities: [
      'Value Added Tax (VAT) distribution analysis and enhancement for state and local governments',
      'Derivation fund monitoring, verification, and revenue enhancement',
      'Internally Generated Revenue (IGR) optimization and growth strategy',
      'Public finance analysis, monetary and fiscal policy advisory, and statutory allocation consulting',
    ],
    projectsHeading: 'Selected State Mandates',
    ordered: true,
    projects: [
      {
        name: 'Akwa Ibom State Government',
        detail:
          'Enhancing VAT distribution to the State and its Local Governments',
      },
      {
        name: 'Kogi State Government',
        detail: 'Monitoring and enhancing statutory derivation funds',
      },
      {
        name: 'Kano State Government',
        detail:
          'Optimizing and growing Internally Generated Revenue (IGR)',
      },
    ],
  },
  {
    id: 'real-estate',
    number: '02',
    shortTitle: 'Real Estate',
    title: 'Real Estate Construction & Development',
    icon: FaBuilding,
    theme: 'dark',
    tagline:
      'High-value residential and commercial developments built with quality finish.',
    overview:
      'We design, manage, and deliver modern residential and commercial structures defined by sound engineering, quality finishes, and timely execution.', 
    capabilities: [
      'Architectural design and development planning',
      'Modern residential construction (apartments, duplexes, and terraces)',
      'Commercial building construction (retail and mixed-use spaces)',
      'End-to-end project management, quality assurance, and delivery',
    ],
    projectsHeading: 'Selected Projects (Abuja)',
    projectsCta: {
      label: 'View Real Estate Projects',
      to: '/projects?category=real-estate',
    },
    ordered: false,
    projects: [
      {
        name: 'Wuye',
        detail: 'Construction of 8 units of 3-bedroom apartments',
        status: 'Completed',
        to: '/projects/hgs-wuye',
      },
      {
        name: 'Life Camp',
        detail: 'Construction of 2 separate 4-bedroom duplexes',
        status: 'Completed',
        to: '/projects/hgs-life-camp',
      },
      {
        name: 'Saraha Estate, Gwarinpa',
        detail: 'Construction of a commercial supermarket building',
        status: 'Completed',
      },
      {
        name: 'Dakibiyu',
        detail: 'Construction of 5 units of terraces',
        status: 'Ongoing',
        to: '/projects/hgs-dakibiyu',
      },
    ],
  },
  {
    id: 'road-maintenance',
    number: '03',
    shortTitle: 'Road Maintenance',
    title: 'Road Maintenance & Surface Rehabilitation',
    icon: FaRoad,
    theme: 'light',
    tagline:
      'Targeted, agency-trusted carriageway restoration for safer, smoother road networks.',
    overview: 'We don’t just patch potholes—we restore road surfaces to last. Using modern infrared asphalt recycling technology, Hi Grade Systems Ltd delivers faster, more cost-effective carriageway repairs with minimal traffic disruption.',
    capabilitiesHeading: 'How It Works',
    capabilities: [
      {
        title: 'Infrared Heating',
        detail:
          'A rear-tilting infrared heating head softens the damaged road surface and edges up to 180 °C without burning the asphalt.',
      },
      {
        title: 'On-Site Asphalt Recycling',
        detail:
          'An insulated hopper heats reclaimed asphalt (RAP) to 150–160 °C, restoring its original binder properties so crews reuse existing material on site instead of buying fresh hot-mix.',
      },
      {
        title: 'Seamless Bonding',
        detail:
          'Because both the existing road and recycled filler are heated, they fuse seamlessly—eliminating weak joints where water seeps in and causes new cracks.',
      },
    ],
    projectsHeading: 'Selected Agency Projects',
    projectsPosition: 'left',
    projectsCta: {
      label: 'View Road Maintenance Gallery',
      to: '/projects?category=road-maintenance',
    },
    ordered: false,
    projects: [
      {
        name: 'Karu–Keffi Highway',
        detail: 'Pothole filling and surface repairs',
      },
      {
        name: '4th Avenue, Gwarinpa',
        detail: 'Pothole filling and surface repairs',
      },
      {
        name: '69 Road, Gwarinpa',
        detail: 'Pothole filling and surface repairs',
      },
    ],
  },
];

function Services() {
  const pageRef = useScrollReveal();

  return (
    <div ref={pageRef}>
      <PageHero
        title="Our Services"
        titleId="services-page-title"
        image="/images/realestate/lifecamp/property-forsale-lifecamp.jpg"
        imagePosition="center 46%"
        minHeight="clamp(400px, 40vw, 560px)"
      />

      <section
        className={styles.introSection}
        aria-labelledby="services-intro-heading"
      >
        <div className={styles.introGrid}>
          <div className={styles.introHeader} data-reveal="left">
            <p className={styles.eyebrow}>Our Services</p>
            <h2 id="services-intro-heading" className={styles.introHeading}>
              Nearly Three Decades of Institutional Trust{' '}
              <span>&amp; Precision Delivery.</span>
            </h2>
            <p className={styles.estBadge}>
              Founded 1998 &middot; RC 341657 &middot; Nationwide Capacity
            </p>
          </div>

          <div className={styles.introBody} data-reveal="right">
            <p>
              Founded in 1998 and headquartered in Abuja with full operational
              capacity across Nigeria, Hi Grade Systems Ltd delivers measurable
              value across three core sectors: Fiscal Consultancy, Real Estate
              Construction, and Road Maintenance. Trusted by state governments,
              public agencies, and private investors alike, we pair senior
              institutional expertise with modern technology and disciplined
              execution.
            </p>
            <nav className={styles.pillarNav} aria-label="Jump to service">
              {SERVICES.map(({ id, number, shortTitle }) => (
                <a key={id} href={`#${id}`} className={styles.pillarNavLink}>
                  <span className={styles.pillarNavIndex}>{number}</span>
                  <span>{shortTitle}</span>
                </a>
              ))}
            </nav>
          </div>
        </div>
      </section>

      <section
        className={styles.pillarsBand}
        aria-label="Core service sectors"
      >
        <div className={styles.pillarsContainer}>
          {SERVICES.map((service) => {
            const Icon = service.icon;
            const isDark = service.theme === 'dark';
            const ListTag = service.ordered ? 'ol' : 'ul';
            const projectsOnLeft = service.projectsPosition === 'left';

            const projectsBlock = (
              <div
                className={`${styles.detailBlock} ${
                  projectsOnLeft ? styles.projectsBlockLeft : ''
                }`}
              >
                <h3 className={styles.detailHeading}>
                  {service.projectsHeading}
                </h3>
                <ListTag
                  className={`${styles.projectsList} ${
                    projectsOnLeft ? styles.projectsListCompact : ''
                  }`}
                >
                  {service.projects.map((project, index) => (
                    <li key={project.name} className={styles.projectRow}>
                      {service.ordered ? (
                        <span
                          className={styles.projectIndex}
                          aria-hidden="true"
                        >
                          {String(index + 1).padStart(2, '0')}
                        </span>
                      ) : (
                        <span
                          className={styles.projectBullet}
                          aria-hidden="true"
                        />
                      )}

                      <div className={styles.projectInfo}>
                        <div className={styles.projectNameRow}>
                          {project.to ? (
                            <Link
                              to={project.to}
                              className={styles.projectLink}
                            >
                              <span>{project.name}</span>
                              <FaArrowRight aria-hidden="true" />
                            </Link>
                          ) : (
                            <span className={styles.projectName}>
                              {project.name}
                            </span>
                          )}

                          {project.status && (
                            <span
                              className={`${styles.statusBadge} ${
                                project.status === 'Ongoing'
                                  ? styles.statusOngoing
                                  : styles.statusCompleted
                              }`}
                            >
                              {project.status}
                            </span>
                          )}
                        </div>
                        <p className={styles.projectDetail}>{project.detail}</p>
                      </div>
                    </li>
                  ))}
                </ListTag>
              </div>
            );

            return (
              <article
                key={service.id}
                id={service.id}
                className={`${styles.pillarCard} ${
                  isDark ? styles.pillarCardDark : ''
                } ${projectsOnLeft ? styles.pillarCardCompact : ''}`}
                aria-labelledby={`${service.id}-heading`}
                data-reveal="up"
              >
                <div className={styles.pillarOverview}>
                  <div className={styles.pillarMeta}>
                    <span className={styles.pillarIcon} aria-hidden="true">
                      <Icon />
                    </span>
                    <span className={styles.pillarNumber}>
                      Pillar {service.number}
                    </span>
                  </div>
                  <h2
                    id={`${service.id}-heading`}
                    className={styles.pillarTitle}
                  >
                    {service.title}
                  </h2>
                  <p className={styles.pillarTagline}>{service.tagline}</p>
                  <p className={styles.pillarDescription}>{service.overview}</p>
                  {projectsOnLeft && projectsBlock}
                  {service.projectsCta && (
                    <Link to={service.projectsCta.to} className={styles.pillarCta}>
                      <span>{service.projectsCta.label}</span>
                      <FaArrowRight aria-hidden="true" />
                    </Link>
                  )}
                </div>

                <div className={styles.pillarDetails}>
                  <div className={styles.detailBlock}>
                    <h3 className={styles.detailHeading}>
                      {service.capabilitiesHeading ?? 'Core Capabilities'}
                    </h3>
                    {typeof service.capabilities[0] === 'string' ? (
                      <ul className={styles.capabilitiesGrid}>
                        {service.capabilities.map((capability) => (
                          <li
                            key={capability}
                            className={styles.capabilityTile}
                          >
                            <FaCheck
                              className={styles.checkIcon}
                              aria-hidden="true"
                            />
                            <span>{capability}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <ol className={styles.processList}>
                        {service.capabilities.map((step, index) => (
                          <li
                            key={step.title}
                            className={styles.processTile}
                          >
                            <span
                              className={styles.projectIndex}
                              aria-hidden="true"
                            >
                              {String(index + 1).padStart(2, '0')}
                            </span>
                            <div className={styles.processBody}>
                              <strong className={styles.processTitle}>
                                {step.title}
                              </strong>
                              <p className={styles.processDetail}>
                                {step.detail}
                              </p>
                            </div>
                          </li>
                        ))}
                      </ol>
                    )}
                  </div>

                  {!projectsOnLeft && projectsBlock}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section
        className={styles.ctaSection}
        aria-labelledby="services-cta-heading"
      >
        <div className={styles.ctaBanner} data-reveal="up">
          <div className={styles.ctaContent}>
            <p className={styles.eyebrow}>Work With Us</p>
            <h2 id="services-cta-heading" className={styles.ctaHeading}>
              Ready to Partner With a Proven Team?
            </h2>
            <p className={styles.ctaText}>
              Whether you represent a government institution seeking fiscal
              optimization or an investor commissioning a high-quality
              development, Hi Grade Systems Ltd brings nearly three decades of
              experience for your service.
            </p>
          </div>
          <div className={styles.ctaActions}>
            <Link to="/projects" className={styles.ctaPrimary}>
              <span>Explore Our Projects</span>
              <FaArrowRight aria-hidden="true" />
            </Link>
            <Link to="/contact" className={styles.ctaSecondary}>
              <span>Contact Us</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Services;
