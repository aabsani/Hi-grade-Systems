import PageHero from '../components/PageHero';
import { useScrollReveal } from '../hooks/useScrollReveal';
import styles from './About.module.css';

const TEAM_MEMBERS = [
  {
    role: 'Data Analyst',
    name: 'Nasir Sufi, MCPN',
    image: '/images/team/data-analyst.png',
    alt: 'Nasir Sufi',
  },
  {
    role: 'Admin Manager',
    name: 'Nasir Sani',
    image: '/images/team/admin-manager.png',
    alt: 'Nasir Sani',
  },
  {
    role: 'Project Manager',
    name: 'Abdulwahab Sani',
    image: '/images/team/project-manager.png',
    alt: 'Abdulwahab Sani',
  },
];

function About() {
  const pageRef = useScrollReveal();

  return (
    <div ref={pageRef}>
      <PageHero
        title="About Us"
        titleId="about-title"
        image="/images/realestate/wuye/wuye-architects-impression.jpg"
      />
      <section className={styles.aboutContent} aria-labelledby="who-we-are">
        <div className={styles.aboutImageFrame} data-reveal="left">
          <img
            className={styles.aboutImage}
            src="/images/homepage-cover.JPG"
            alt="Hi Grade Office Staff"
          />
        </div>
        <div className={styles.aboutCopy} data-reveal="right">
          <p className={styles.aboutEyebrow}>About Us</p>
          <h2 id="who-we-are">Who We Are</h2>
          <p>
            Hi Grade Systems Ltd (RC 341657) is an Abuja-based company delivering quality
            across three core areas: real estate construction, fiscal
            consultancy and road maintenance. We work nationally and are ready
            to execute on projects anywhere in Nigeria.
          </p>
          <p>
            <strong>Real Estate Construction:</strong> Design it. Manage it. Build it. Hi Grade Systems takes your real estate
            project from concept to completion, with five delivered projects, from duplexes to terraces and apartments,
            and a reputation for quality that stands on solid ground.
          </p>
          <p>
            <strong>Fiscal Consultancy:</strong> We help governments and organisations manage public finances. A key part of our work is helping states improve their Internally Generated Revenue (IGR).
            We identify revenue gaps, strengthen collection systems, and recommend/advice policies that increase revenue without overburdening citizens or businesses.
          </p>
          <p>
            <strong>Road Maintenance:</strong> We provide comprehensive road maintenance services, including pothole filling and repairs. Using our all-in-one infrared asphalt road
            maintenance machine, we can repair potholes and cracks in a single pass, making roads safer and more durable.
          </p>
        </div>
      </section>
      <div className={styles.sectionDivider} aria-hidden="true">
        <span />
      </div>
      <section className={styles.ethos} aria-labelledby="mission-vision">
        <p className={styles.ethosEyebrow} data-reveal="up">Our Ethos</p>
        <h2 id="mission-vision" className={styles.ethosHeading} data-reveal="up">
          Mission &amp; Vision
        </h2>
        <div className={styles.ethosGrid}>
          <article className={styles.missionCard} data-reveal="left">
            <span className={styles.cardNumber} aria-hidden="true">01</span>
            <h3>Mission</h3>
            <p>
              To deliver unparalleled outcomes through a team of highly experienced
              experts in public finance, monetary and fiscal policy, and in real
              estate design, project management and construction; backed by
              state-of-the-art technology and committed to the satisfaction of
              every client.
            </p>
          </article>
          <article className={styles.visionCard} data-reveal="right">
            <span className={styles.cardNumber} aria-hidden="true">02</span>
            <h3>Vision</h3>
            <p>
              To be Nigeria&apos;s topmost consultants in public policy, especially
              public finance and fiscal policy, and a leading name in real estate
              construction known for quality design and delivery.
            </p>
          </article>
        </div>
      </section>
      <div className={styles.sectionDivider} aria-hidden="true">
        <span />
      </div>
      <section className={styles.team} aria-labelledby="team-heading">
        <p className={styles.teamEyebrow} data-reveal="up">Our Team</p>
        <h2 id="team-heading" className={styles.teamHeading} data-reveal="up">
          Meet Our Team
        </h2>

        <article className={styles.ceoCard} data-reveal="up">
          <div className={styles.ceoImageFrame}>
            <img
              className={styles.ceoImage}
              src="/images/team/ceo.png"
              alt="Alh. Abdullahi S. Maiunguwa"
            />
          </div>
          <div className={styles.ceoInfo}>
            <p className={styles.memberRole}>MD / CEO</p>
            <h3 className={styles.memberName}>Alh. Abdullahi S. Maiunguwa</h3>
            <p className={styles.ceoDescription}>
              With over 30 years in the public civil service, our CEO brings
              deep, firsthand knowledge of how Nigeria&apos;s public finances work.
              He retired from the Revenue Mobilisation, Allocation and Fiscal
              Commission (RMAFC) as Director of Allocation, where he helped shape
              how national revenue is shared across the federation.
            </p>
            <p className={styles.ceoDescription}>
              Today, he serves as Hi Grade Systems&apos; lead public finance analyst
              and revenue specialist. He has chaired and participated in several
              government Federation Account Allocation Committee (FAAC)
              committees, applying that experience to every client engagement.
            </p>
          </div>
        </article>

        <div className={styles.teamGrid}>
          {TEAM_MEMBERS.map(({ role, name, image, alt }) => (
            <article className={styles.teamCard} data-reveal="up" key={name}>
              <img
                className={styles.memberImage}
                src={image}
                alt={alt}
              />
              <div className={styles.memberInfo}>
                <p className={styles.memberRole}>{role}</p>
                <h3 className={styles.memberName}>{name}</h3>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default About;
