import { Link } from 'react-router-dom';
import { school } from '../data/school';
import { Icon } from './Icon';

const columns = [
  {
    title: 'The School',
    links: [
      { label: 'Introduction', to: '/#introduction' },
      { label: 'Our Legacy', to: '/#legacy' },
      { label: 'Academics', to: '/academics' },
      { label: 'Faculty', to: '/faculty' },
    ],
  },
  {
    title: 'Campus',
    links: [
      { label: 'Campus Life', to: '/campus-life' },
      { label: 'Facilities', to: '/campus-life#facilities' },
      { label: 'Sport & Grounds', to: '/campus-life#sport' },
      { label: 'Gallery', to: '/campus-life#gallery' },
    ],
  },
  {
    title: 'Join Mayoor',
    links: [
      { label: 'Admissions', to: '/connect#admissions' },
      { label: 'Admissions Portal', to: school.admissionsPortal, external: true },
      { label: 'Enquiries', to: '/connect#enquiry' },
      { label: 'Visit the Campus', to: '/connect#visit' },
    ],
  },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer__top">
          <div className="footer__identity">
            <Link to="/" className="footer__wordmark" aria-label="Mayoor School home">
              Mayoor<span className="footer__wordmark-dot">.</span>
            </Link>
            <p className="footer__statement">
              A co-educational day school in Ajmer, founded in 1980 under the Mayo College General
              Council. Nursery to Class XII, CBSE affiliated, and a registered Cambridge
              International School.
            </p>
            <a
              className="footer__admissions"
              href={school.admissionsPortal}
              target="_blank"
              rel="noreferrer noopener"
            >
              Admissions open
              <Icon name="arrowUpRight" size={14} />
            </a>
          </div>

          <div className="footer__columns">
            {columns.map((column) => (
              <div className="footer__column" key={column.title}>
                <h3 className="footer__column-title">{column.title}</h3>
                <ul>
                  {column.links.map((link) =>
                    'external' in link && link.external ? (
                      <li key={link.label}>
                        <a href={link.to} target="_blank" rel="noreferrer noopener">
                          {link.label}
                          <Icon name="arrowUpRight" size={12} />
                        </a>
                      </li>
                    ) : (
                      <li key={link.label}>
                        <Link to={link.to}>{link.label}</Link>
                      </li>
                    ),
                  )}
                </ul>
              </div>
            ))}

            <div className="footer__column footer__column--contact">
              <h3 className="footer__column-title">Visit</h3>
              <address>
                {school.address.line1}
                <br />
                {school.address.city}, {school.address.state} {school.address.pin}
              </address>
              <a href={school.contact.landlineHref}>{school.contact.landline}</a>
              <a href={school.contact.mobileHref}>{school.contact.mobile}</a>
              <a href={school.contact.emailHref}>{school.contact.email}</a>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            © {year} Mayoor School, Ajmer. All rights reserved.
          </p>
          <div className="footer__socials">
            {school.socials.map((social) => (
              <a key={social.label} href={social.href} target="_blank" rel="noreferrer noopener">
                {social.label}
              </a>
            ))}
          </div>
          <p className="footer__note">
            Content drawn from Mayoor School&rsquo;s published materials. Photography © Mayoor
            School.
          </p>
        </div>
      </div>
    </footer>
  );
}
