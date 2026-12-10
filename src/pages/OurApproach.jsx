import { FaArrowRight } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import { useScrollReveal } from '../hooks/useScrollReveal';
import styles from './OurApproach.module.css';

const DELIVERY_STEPS = [
  {
    step: '01',
    title: 'Assess & Align',
    description:
      'We conduct a thorough review of client goals, site or fiscal realities, and regulatory requirements to establish a clear, realistic scope.',
  },
  {
    step: '02',
    title: 'Design & Strategize',
    description:
      'Our multidisciplinary experts develop actionable fiscal frameworks, architectural plans, or engineering specifications tailored for durability and measurable impact.',
  },
  {
    step: '03',
    title: 'Execute with Discipline',
    description:
      'Leveraging modern technology and tight project management, we coordinate resources, timelines, and quality standards with full transparency.',
  },
  {
    step: '04',
    title: 'Verify & Sustain',
    description:
      'Every deliverable undergoes rigorous final inspection and performance validation to ensure long-term value for stakeholders and communities.',
  },
];

const AT_A_GLANCE_ITEMS = [
  {
    number: '01',
    metric: '30+ Years',
    detail: 'Senior public finance & civil service leadership',
  },
  {
    number: '02',
    metric: '3 State Governments',
    detail: 'Advised on fiscal policy (Akwa Ibom, Kogi, Kano)',
  },
  {
    number: '03',
    metric: '5 Projects Completed',
    detail: 'Duplexes, terraces, commercial and apartments',
  },
  {
    number: '04',
    metric: 'Rehabilitated Karu-Keffi highway, 4th Avenue Gwarinpa & 69 Rd Gwarinpa',
    detail: 'Restored through targeted pothole repairs and rehabilitation',
  },
  {
    number: '05',
    metric: 'Nationwide Capacity',
    detail: 'Based in Abuja, delivering across Nigeria',
  },
];

function OurApproach() {
  const pageRef = useScrollReveal();

  return (
    <div ref={pageRef}>
      <PageHero
        title="Our Approach"
        titleId="our-approach-title"
        image="/images/roadmaintenance/pilot-project2.JPG"
      />

      <section className={styles.introSection} aria-labelledby="approach-heading">
        <div className={styles.introGrid}>
          <div className={styles.introHeader} data-reveal="left">
            <p className={styles.eyebrow}>The Hi Grade Systems Approach</p>
            <h2 id="approach-heading" className={styles.introHeading}>
              Institutional Rigour. <span>Precision Execution.</span>
            </h2>
            {/* <p className={styles.locationBadge}>
              Abuja Headquarters &middot; 36 States &amp; FCT
            </p> */}
          </div>

          <div className={styles.introBody} data-reveal="right">
            <p>
              Whether we are advising state governments on complex fiscal policy
              or delivering enduring residential developments and road
              infrastructure, Hi Grade Systems Ltd operates by a single
              standard: expertise-led, technology-backed execution that puts
              client outcomes first.
            </p>
            <p>
              From our main office in Abuja, with full operational capacity
              across all 36 states and the FCT, we bridge high-level strategic
              insight with disciplined on-the-ground delivery. Every mandate is
              guided by four core principles:
            </p>
          </div>
        </div>
      </section>

      <div className={styles.sectionDivider} aria-hidden="true">
        <span />
      </div>

      <section
        className={styles.deliverySection}
        aria-labelledby="delivery-heading"
      >
        <div className={styles.sectionInner}>
          <div className={styles.sectionHeader} data-reveal="up">
            <p className={styles.eyebrow}>Four Core Principles</p>
            <h2 id="delivery-heading" className={styles.sectionHeading}>
              How We Deliver
            </h2>
          </div>

          <ol className={styles.stepsGrid}>
            {DELIVERY_STEPS.map(({ step, title, description }) => (
              <li className={styles.stepCard} data-reveal="up" key={step}>
                <div className={styles.stepHeader}>
                  <span className={styles.stepBadge} aria-hidden="true">
                    {step}
                  </span>
                  <span className={styles.stepWatermark} aria-hidden="true">
                    {step}
                  </span>
                </div>
                <h3 className={styles.stepTitle}>{title}</h3>
                <p className={styles.stepDescription}>{description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        className={styles.glanceSection}
        aria-labelledby="at-a-glance-heading"
      >
        <div className={styles.glancePanel} data-reveal="up">
          <div className={styles.glanceHeader}>
            <p className={styles.glanceEyebrow}>Track Record</p>
            <h2 id="at-a-glance-heading" className={styles.glanceHeading}>
              At a Glance
            </h2>
            <p className={styles.glanceLead}>
              Proven public-sector insight and on-the-ground engineering
              delivery across Nigeria.
            </p>
            <Link to="/services" className={styles.glanceCta}>
              <span>Explore Our Services</span>
              <FaArrowRight aria-hidden="true" />
            </Link>
          </div>

          <ol className={styles.glanceList}>
            {AT_A_GLANCE_ITEMS.map(({ number, metric, detail }) => (
              <li className={styles.glanceItem} data-reveal="up" key={metric}>
                <span className={styles.glanceNumber} aria-hidden="true">
                  {number}
                </span>
                <div className={styles.glanceItemBody}>
                  <h3 className={styles.glanceMetric}>{metric}</h3>
                  <p className={styles.glanceDetail}>{detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}

export default OurApproach;
