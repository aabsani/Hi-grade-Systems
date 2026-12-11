import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SITE_URL = 'https://higradesystems.com';
const SITE_NAME = 'Hi Grade Systems Ltd';
const DEFAULT_IMAGE = `${SITE_URL}/images/realestate/wuye/wuye-front-perspective.jpeg`;

const ROUTE_META = {
  '/': {
    title: SITE_NAME,
    description:
      'Hi Grade Systems Ltd is an Abuja-based company founded in 1998, delivering fiscal consultancy, real estate construction, and infrared asphalt road maintenance across Nigeria.',
    image: DEFAULT_IMAGE,
  },
  '/about': {
    title: 'About Us',
    description:
      'Learn about Hi Grade Systems Ltd, our mission and vision, and our leadership team led by former RMAFC Director of Allocation Alh. Abdullahi S. Maiunguwa.',
    image: `${SITE_URL}/images/homepage-cover.JPG`,
  },
  '/our-approach': {
    title: 'Our Approach',
    description:
      'Discover how Hi Grade Systems Ltd combines 30+ years of institutional rigour with disciplined execution across all 36 states and the FCT.',
    image: `${SITE_URL}/images/roadmaintenance/pilot-project2.JPG`,
  },
  '/services': {
    title: 'Our Services',
    description:
      'Explore our three core services: Fiscal Consultancy & Public Finance Advisory, Real Estate Construction & Development, and Infrared Asphalt Road Maintenance.',
    image: `${SITE_URL}/images/realestate/lifecamp/property-forsale-lifecamp.jpg`,
  },
  '/projects': {
    title: 'Our Projects',
    description:
      'View completed and ongoing residential developments in Wuye, Life Camp, and Dakibiyu alongside road rehabilitation projects across Abuja.',
    image: DEFAULT_IMAGE,
  },
  '/projects/hgs-wuye': {
    title: 'HGS Wuye',
    description:
      'HGS Wuye: 8 units of completed 3-bedroom residential apartments in Wuye District, FCT Abuja by Hi Grade Systems Ltd.',
    image: `${SITE_URL}/images/realestate/wuye/wuye-front-perspective.jpeg`,
  },
  '/projects/hgs-life-camp': {
    title: 'HGS Life Camp',
    description:
      'HGS Life Camp: 2 completed 4-bedroom detached luxury duplexes with detached BQ and self-contained units in Life Camp, FCT Abuja.',
    image: `${SITE_URL}/images/realestate/lifecamp/lifecamp-architect-impression.jpeg`,
  },
  '/projects/hgs-dakibiyu': {
    title: 'HGS Dakibiyu',
    description:
      'HGS Dakibiyu: 5 ongoing modern residential terrace units in Dakibiyu District, FCT Abuja by Hi Grade Systems Ltd.',
    image: `${SITE_URL}/images/realestate/dakibiyu/architects-impression1.jpeg`,
  },
  '/contact': {
    title: 'Contact Us',
    description:
      'Contact Hi Grade Systems Ltd at No. 1A Imo Crescent, Area 1, Garki, Abuja. Call +234 905 960 0327 or +234 803 310 9576, or send us a message online.',
    image: `${SITE_URL}/images/homepage-cover.JPG`,
  },
};

function upsertMeta(attrName, attrValue, content) {
  let tag = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonical(href) {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function PageMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    const normalizedPath =
      pathname.length > 1 && pathname.endsWith('/')
        ? pathname.slice(0, -1)
        : pathname;

    const meta = ROUTE_META[normalizedPath];
    const isNotFound = !meta;

    const fullTitle = isNotFound
      ? `Page Not Found | ${SITE_NAME}`
      : normalizedPath === '/'
        ? SITE_NAME
        : `${meta.title} | ${SITE_NAME}`;

    const description = isNotFound
      ? 'The requested page could not be found on Hi Grade Systems Ltd.'
      : meta.description;

    const canonicalUrl = `${SITE_URL}${normalizedPath === '/' ? '/' : normalizedPath}`;
    const image = isNotFound ? DEFAULT_IMAGE : meta.image;

    document.title = fullTitle;
    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', isNotFound ? 'noindex, nofollow' : 'index, follow');
    upsertCanonical(canonicalUrl);

    upsertMeta('property', 'og:title', fullTitle);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', image);

    upsertMeta('name', 'twitter:title', fullTitle);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', image);
  }, [pathname]);

  return null;
}

export default PageMeta;
