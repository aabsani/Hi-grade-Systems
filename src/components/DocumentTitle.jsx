import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SITE_NAME = 'Hi Grade Systems Ltd';

const ROUTE_TITLES = {
  '/about': 'About Us',
  '/our-approach': 'Our Approach',
  '/services': 'Our Services',
  '/projects': 'Our Projects',
  '/projects/hgs-wuye': 'HGS Wuye',
  '/projects/hgs-life-camp': 'HGS Life Camp',
  '/projects/hgs-dakibiyu': 'HGS Dakibiyu',
  '/contact': 'Contact Us',
};

function DocumentTitle() {
  const { pathname } = useLocation();

  useEffect(() => {
    const normalizedPath =
      pathname.length > 1 && pathname.endsWith('/')
        ? pathname.slice(0, -1)
        : pathname;

    if (normalizedPath === '/') {
      document.title = SITE_NAME;
      return;
    }

    const pageTitle = ROUTE_TITLES[normalizedPath];
    document.title = pageTitle
      ? `${pageTitle} | ${SITE_NAME}`
      : `Page Not Found | ${SITE_NAME}`;
  }, [pathname]);

  return null;
}

export default DocumentTitle;
