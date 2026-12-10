import { useState } from 'react';
import {
  FaArrowRight,
  FaArrowUpRightFromSquare,
  FaEnvelope,
  FaLocationDot,
  FaPhone,
} from 'react-icons/fa6';
import PageHero from '../components/PageHero';
import { useScrollReveal } from '../hooks/useScrollReveal';
import styles from './Contact.module.css';

const OFFICE_ADDRESS = 'No. 1A Imo Crescent, Area 1, Garki, FCT Abuja';
const MAP_EMBED_URL =
  'https://maps.google.com/maps?q=No.%201A%20Imo%20Crescent,%20Area%201,%20Garki,%20Abuja&t=&z=16&ie=UTF8&iwloc=&output=embed';
const MAP_DIRECTIONS_URL =
  'https://www.google.com/maps/search/?api=1&query=No.+1A+Imo+Crescent,+Area+1,+Garki,+Abuja';

const CONTACT_ITEMS = [
  {
    label: 'Office Address',
    value: OFFICE_ADDRESS,
    icon: FaLocationDot,
  },
  {
    label: 'Phone',
    links: [
      { value: '+234 905 960 0327', href: 'tel:+2349059600327' },
      { value: '+234 803 310 9576', href: 'tel:+2348033109576' },
    ],
    icon: FaPhone,
  },
  {
    label: 'Email',
    value: 'higradesystems@gmail.com',
    href: 'mailto:higradesystems@gmail.com',
    icon: FaEnvelope,
  },
];

const INQUIRY_TOPICS = [
  'Fiscal Consultancy',
  'Real Estate Construction',
  'Road Maintenance',
  'General Inquiry',
];

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  topic: INQUIRY_TOPICS[0],
  message: '',
};

function Contact() {
  const pageRef = useScrollReveal();
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const subject = encodeURIComponent(
      `[Website Inquiry] ${formData.topic} — ${formData.name}`,
    );
    const body = encodeURIComponent(
      [
        `Name: ${formData.name}`,
        `Email: ${formData.email}`,
        formData.phone ? `Phone: ${formData.phone}` : null,
        `Topic: ${formData.topic}`,
        '',
        formData.message,
      ]
        .filter((line) => line !== null)
        .join('\n'),
    );

    window.location.href = `mailto:higradesystems@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <div ref={pageRef}>
      <PageHero
        title="Contact Us"
        titleId="contact-page-title"
        image="/images/homepage-cover.JPG"
      />

      <section
        className={styles.contactSection}
        aria-labelledby="contact-heading"
      >
        <div className={styles.contactGrid}>
          <div className={styles.infoColumn} data-reveal="left">
            <p className={styles.eyebrow}>Get In Touch</p>
            <h2 id="contact-heading" className={styles.heading}>
              Let&apos;s Discuss Your Project
            </h2>
            <p className={styles.lead}>
              Reach out to our Abuja office for fiscal advisory, real estate
              developments, or road maintenance mandates across Nigeria.
            </p>

            <ul className={styles.infoList}>
              {CONTACT_ITEMS.map(({ label, value, href, links, icon: Icon }) => (
                <li key={label} className={styles.infoItem}>
                  <span className={styles.infoIcon} aria-hidden="true">
                    <Icon />
                  </span>
                  <div className={styles.infoText}>
                    <span className={styles.infoLabel}>{label}</span>
                    {links ? (
                      <div className={styles.infoLinksGroup}>
                        {links.map((item) => (
                          <a
                            key={item.href}
                            href={item.href}
                            className={styles.infoLink}
                          >
                            {item.value}
                          </a>
                        ))}
                      </div>
                    ) : href ? (
                      <a href={href} className={styles.infoLink}>
                        {value}
                      </a>
                    ) : (
                      <span className={styles.infoValue}>{value}</span>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            <div className={styles.mapCard}>
              <iframe
                title="Hi Grade Systems Ltd Office Location"
                src={MAP_EMBED_URL}
                className={styles.mapFrame}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <div className={styles.mapFooter}>
                <span className={styles.mapAddress}>{OFFICE_ADDRESS}</span>
                <a
                  href={MAP_DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.directionsLink}
                >
                  <span>Open in Google Maps</span>
                  <FaArrowUpRightFromSquare aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className={styles.formCard} data-reveal="right">
            <h3 className={styles.formTitle}>Send Us a Message</h3>
            <p className={styles.formSubtitle}>
              Fill out the form below to compose an email directly to our team.
            </p>

            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.fieldRow}>
                <div className={styles.field}>
                  <label htmlFor="contact-name">Full Name</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Your full name"
                    value={formData.name}
                    onChange={handleChange}
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="contact-email">Email Address</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className={styles.fieldRow}>
                <div className={styles.field}>
                  <label htmlFor="contact-phone">Phone (Optional)</label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    placeholder="+234 ..."
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="contact-topic">Service Interest</label>
                  <select
                    id="contact-topic"
                    name="topic"
                    value={formData.topic}
                    onChange={handleChange}
                  >
                    {INQUIRY_TOPICS.map((topic) => (
                      <option key={topic} value={topic}>
                        {topic}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className={styles.field}>
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  placeholder="Briefly describe your project or inquiry..."
                  value={formData.message}
                  onChange={handleChange}
                />
              </div>

              <button type="submit" className={styles.submitBtn}>
                <span>Send Message</span>
                <FaArrowRight aria-hidden="true" />
              </button>

              {submitted && (
                <p className={styles.statusNotice} role="status">
                  Your email client should open with your message pre-filled. You
                  can also reach us directly at{' '}
                  <a href="mailto:higradesystems@gmail.com">
                    higradesystems@gmail.com
                  </a>
                  .
                </p>
              )}
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
