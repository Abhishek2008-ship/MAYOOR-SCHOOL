import { useState } from 'react';
import { Icon } from '../components/Icon';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { SectionHead } from '../components/SectionHead';
import { SplitHeading } from '../components/SplitHeading';
import { campusImages, school } from '../data/school';

const subjects = ['Admissions', 'Campus visit', 'Academics', 'General enquiry'];

type Values = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
};

const emptyValues: Values = {
  name: '',
  email: '',
  phone: '',
  subject: 'Admissions',
  message: '',
};

const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(school.address.mapsQuery)}&output=embed`;

export default function Connect() {
  const [values, setValues] = useState<Values>(emptyValues);
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string>>>({});
  const [sent, setSent] = useState(false);
  const [mailto, setMailto] = useState('');

  const update = (key: keyof Values, value: string) => {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const validate = () => {
    const next: Partial<Record<keyof Values, string>> = {};
    if (values.name.trim().length < 2) next.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (values.phone.trim() && !/^[+()\-\s\d]{7,20}$/.test(values.phone.trim())) {
      next.phone = 'Please enter a valid phone number, or leave this blank.';
    }
    if (values.message.trim().length < 20) {
      next.message = 'Please write at least 20 characters so we can help properly.';
    }
    return next;
  };

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) {
      const first = document.querySelector<HTMLElement>('[aria-invalid="true"]');
      first?.focus();
      return;
    }

    const body = [
      `Name: ${values.name}`,
      `Email: ${values.email}`,
      `Phone: ${values.phone || '—'}`,
      `Subject: ${values.subject}`,
      '',
      values.message,
    ].join('\n');

    const href = `mailto:${school.contact.email}?subject=${encodeURIComponent(
      `[Website enquiry] ${values.subject}`,
    )}&body=${encodeURIComponent(body)}`;

    setMailto(href);
    setSent(true);
    window.location.href = href;
  };

  return (
    <>
      <PageHeader
        index="04"
        eyebrow="Connect"
        lines={['Come and', 'find us']}
        lede="Mayoor School sits at Alwar Gate in Ajmer, opposite the LIC office, on the Mayo College campus along Ranade Marg — a short walk from Mayo College itself."
        image={campusImages.building}
        imageAlt="Mayoor School buildings seen across the field"
        imagePosition="70% center"
        meta={
          <>
            <span>Alwar Gate, Ajmer</span>
            <span>Rajasthan 305001</span>
            <span>0145-2660090</span>
          </>
        }
      />

      {/* Contact details + map */}
      <section className="section contact" id="visit">
        <div className="shell">
          <SectionHead
            index="01"
            eyebrow="The School"
            title="Where to write, call, or walk in"
            aside={
              <p className="lede">
                The school office is the first point of contact for admissions, records and general
                enquiries. The admissions portal handles applications directly.
              </p>
            }
          />

          <div className="contact__grid">
            <div className="contact__details">
              <Reveal className="contact__block">
                <h3 className="contact__label">Address</h3>
                <address className="contact__address">
                  {school.address.line1}
                  <br />
                  {school.address.city}, {school.address.state} {school.address.pin}
                  <br />
                  {school.address.country}
                </address>
                <a
                  className="link-underline contact__link"
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    school.address.mapsQuery,
                  )}`}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  Open in Google Maps
                  <Icon name="arrowUpRight" size={14} />
                </a>
              </Reveal>

              <Reveal className="contact__block" delay={0.06}>
                <h3 className="contact__label">Telephone</h3>
                <div className="contact__lines">
                  <a href={school.contact.landlineHref}>{school.contact.landline}</a>
                  <a href={school.contact.mobileHref}>{school.contact.mobile}</a>
                </div>
                <p className="contact__note">Fax {school.contact.fax}</p>
              </Reveal>

              <Reveal className="contact__block" delay={0.12}>
                <h3 className="contact__label">Email</h3>
                <div className="contact__lines">
                  <a href={school.contact.emailHref}>{school.contact.email}</a>
                </div>
                <p className="contact__note">For admissions, use the portal below.</p>
              </Reveal>

              <Reveal className="contact__block" delay={0.18}>
                <h3 className="contact__label">Follow</h3>
                <div className="contact__socials">
                  {school.socials.map((social) => (
                    <a key={social.label} href={social.href} target="_blank" rel="noreferrer noopener">
                      {social.label}
                      <Icon name="arrowUpRight" size={13} />
                    </a>
                  ))}
                </div>
              </Reveal>
            </div>

            <Reveal className="contact__map" delay={0.1}>
              <div className="contact__map-frame">
                <iframe
                  title="Map showing Mayoor School, Alwar Gate, Ajmer"
                  src={mapSrc}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              <div className="contact__map-caption">
                <span className="label">Ajmer, Rajasthan</span>
                <span>Mayoor School · Alwar Gate</span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Enquiry */}
      <section className="section section--dark enquiry" id="enquiry">
        <div className="shell enquiry__grid">
          <div className="enquiry__intro">
            <Reveal>
              <p className="eyebrow">
                <span className="eyebrow__index">02</span>
                Enquiries
              </p>
              <SplitHeading
                className="h2 enquiry__title"
                lines={['Ask us', 'anything']}
                accentWord="anything"
              />
            </Reveal>
            <Reveal delay={0.1}>
              <p className="lede enquiry__lede">
                Send a note to the school office. Your message opens in your own email application,
                addressed to {school.contact.email}, so you keep a copy of what you sent.
              </p>
            </Reveal>
            <Reveal delay={0.16}>
              <ul className="enquiry__points">
                <li>
                  <Icon name="check" size={15} />
                  Admissions questions are best directed to the portal
                </li>
                <li>
                  <Icon name="check" size={15} />
                  Visits can be arranged through the office
                </li>
                <li>
                  <Icon name="check" size={15} />
                  Please include your child&rsquo;s class if relevant
                </li>
              </ul>
            </Reveal>
          </div>

          <div className="enquiry__form-wrap">
            {sent ? (
              <Reveal>
                <div className="enquiry__success" role="status">
                  <span className="enquiry__success-mark">
                    <Icon name="check" size={26} />
                  </span>
                  <h3 className="h3">Your message is ready</h3>
                  <p>
                    We&rsquo;ve opened your email application with the message addressed to the
                    school office. If nothing opened, use the link below.
                  </p>
                  <a className="btn btn--solid" href={mailto}>
                    Open the email
                    <Icon name="arrow" size={15} className="btn__arrow" />
                  </a>
                  <button
                    type="button"
                    className="link-underline enquiry__again"
                    onClick={() => {
                      setSent(false);
                      setValues(emptyValues);
                    }}
                  >
                    Write another message
                  </button>
                </div>
              </Reveal>
            ) : (
              <form className="enquiry__form" onSubmit={onSubmit} noValidate>
                <div className="field">
                  <label htmlFor="enq-name">Your name</label>
                  <input
                    id="enq-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={(event) => update('name', event.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'err-name' : undefined}
                    placeholder="Full name"
                  />
                  {errors.name ? (
                    <p className="field__error" id="err-name" role="alert">
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div className="field">
                  <label htmlFor="enq-email">Email address</label>
                  <input
                    id="enq-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={(event) => update('email', event.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'err-email' : undefined}
                    placeholder="you@example.com"
                  />
                  {errors.email ? (
                    <p className="field__error" id="err-email" role="alert">
                      {errors.email}
                    </p>
                  ) : null}
                </div>

                <div className="field">
                  <label htmlFor="enq-phone">
                    Phone <span className="field__optional">optional</span>
                  </label>
                  <input
                    id="enq-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={values.phone}
                    onChange={(event) => update('phone', event.target.value)}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'err-phone' : undefined}
                    placeholder="+91"
                  />
                  {errors.phone ? (
                    <p className="field__error" id="err-phone" role="alert">
                      {errors.phone}
                    </p>
                  ) : null}
                </div>

                <div className="field">
                  <label htmlFor="enq-subject">Subject</label>
                  <select
                    id="enq-subject"
                    name="subject"
                    value={values.subject}
                    onChange={(event) => update('subject', event.target.value)}
                  >
                    {subjects.map((subject) => (
                      <option key={subject} value={subject}>
                        {subject}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="field field--full">
                  <label htmlFor="enq-message">Your message</label>
                  <textarea
                    id="enq-message"
                    name="message"
                    rows={5}
                    value={values.message}
                    onChange={(event) => update('message', event.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'err-message' : 'enq-hint'}
                    placeholder="Tell us a little about your enquiry."
                  />
                  <p className="field__hint" id="enq-hint">
                    At least 20 characters. {values.message.trim().length} written.
                  </p>
                  {errors.message ? (
                    <p className="field__error" id="err-message" role="alert">
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                <div className="field field--full enquiry__submit">
                  <button type="submit" className="btn btn--solid">
                    Send enquiry
                    <Icon name="arrow" size={15} className="btn__arrow" />
                  </button>
                  <p className="enquiry__disclaimer">
                    Opens your email application — nothing is stored on this website.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Admissions */}
      <section className="section admissions-page" id="admissions">
        <div className="shell admissions-page__grid">
          <div>
            <Reveal>
              <p className="eyebrow">
                <span className="eyebrow__index">03</span>
                Admissions
              </p>
              <SplitHeading
                className="h2 admissions-page__title"
                lines={['Begin your journey', 'with Mayoor']}
                accentWord="Mayoor"
              />
            </Reveal>
            <Reveal delay={0.1}>
              <p className="body-copy admissions-page__body">
                Applications for Nursery to Class XII are handled through the school&rsquo;s
                admissions portal. The office can advise on availability, documentation and the
                process for each stage.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.12} className="admissions-page__card">
            <span className="admissions-page__card-label">Admissions portal</span>
            <a
              className="admissions-page__card-link"
              href={school.admissionsPortal}
              target="_blank"
              rel="noreferrer noopener"
            >
              admissions.mayoorschool.org
              <Icon name="arrowUpRight" size={18} />
            </a>
            <hr className="hairline" />
            <dl className="admissions-page__list">
              <div>
                <dt>Entry</dt>
                <dd>Nursery to Class XII</dd>
              </div>
              <div>
                <dt>School type</dt>
                <dd>Co-educational day school</dd>
              </div>
              <div>
                <dt>Boards</dt>
                <dd>CBSE · Cambridge International</dd>
              </div>
              <div>
                <dt>Office</dt>
                <dd>
                  <a href={school.contact.landlineHref}>{school.contact.landline}</a>
                </dd>
              </div>
            </dl>
            <a
              className="btn btn--solid admissions-page__cta"
              href={school.admissionsPortal}
              target="_blank"
              rel="noreferrer noopener"
            >
              Explore Admissions
              <Icon name="arrowUpRight" size={15} className="btn__arrow" />
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
