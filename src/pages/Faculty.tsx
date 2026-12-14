import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { MaskImage } from '../components/Motion';
import { Arch } from '../components/Ornaments';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { SectionHead } from '../components/SectionHead';
import { SplitHeading } from '../components/SplitHeading';
import { departments, leadership, photos, school } from '../data/school';

function initials(name: string) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2);
}

export default function Faculty() {
  return (
    <>
      <PageHeader
        index="03"
        eyebrow="Our Faculty"
        lines={['A school is', 'its teachers']}
        lede="108 teachers — 28 PGT, 36 TGT and 44 PRT — led by the senior management team."
        image={photos.teaching}
        imageAlt="A teacher talking with students around a table at Mayoor School"
        imagePosition="center 42%"
        meta={
          <>
            <span>108 teachers</span>
            <span>28 PGT · 36 TGT · 44 PRT</span>
            <span>Senior management team</span>
          </>
        }
      />

      {/* Leadership */}
      <section className="section leadership" id="leadership">
        <div className="shell">
          <SectionHead
            index="01"
            eyebrow="Leadership"
            title="The senior management team"
            aside={<p className="lede">Names and roles as published by the school.</p>}
          />

          <div className="leadership__grid">
            {leadership.map((person, index) => (
              <Reveal key={person.name} delay={index * 0.06} className="profile">
                <span className="profile__monogram" aria-hidden="true">
                  {initials(person.name)}
                </span>
                <div className="profile__body">
                  <span className="profile__index">{String(index + 1).padStart(2, '0')}</span>
                  <h3 className="profile__name">{person.name}</h3>
                  <p className="profile__role">{person.role}</p>
                  {person.note ? <p className="profile__note">{person.note}</p> : null}
                </div>
                <Arch className="profile__arch" />
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <p className="leadership__note">
              Portraits are not reproduced here. The school publishes its staff directory at{' '}
              <a href="https://www.mayoorschool.org/Meet_our_Staff.aspx" target="_blank" rel="noreferrer noopener">
                mayoorschool.org
              </a>
              .
            </p>
          </Reveal>
        </div>
      </section>

      {/* Departments */}
      <section className="section section--dark departments" id="departments">
        <div className="shell">
          <SectionHead
            index="02"
            eyebrow="Departments"
            title="Taught by specialists"
            aside={<p className="lede">Teaching is organised into subject departments.</p>}
          />

          <ul className="departments__grid">
            {departments.map((department, index) => (
              <Reveal key={department} delay={(index % 4) * 0.04} className="departments__item">
                <li>
                  <span className="departments__index">{String(index + 1).padStart(2, '0')}</span>
                  <span className="departments__name">{department}</span>
                </li>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={0.1}>
            <div className="departments__foot">
              <p>
                The school does not publish a complete teaching register. Reach current staff through
                the school office.
              </p>
              <a
                className="link-underline"
                href={school.contact.emailHref}
              >
                Write to the school office
                <Icon name="arrow" size={15} className="btn__arrow" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Teaching community */}
      <section className="section teaching">
        <div className="shell teaching__grid">
          <Reveal>
            <p className="eyebrow">
              <span className="eyebrow__index">03</span>
              The Teaching Community
            </p>
            <SplitHeading
              className="h2 teaching__title"
              lines={['Continuity is', 'the quiet advantage']}
              accentWord="Continuity"
            />
          </Reveal>
          <Reveal delay={0.1} className="teaching__body">
            <p className="body-copy">
              108 teachers across the senior secondary, secondary and primary sections, with subject
              specialists in the sciences, humanities, languages, commerce and the arts.
            </p>
            <div className="teaching__actions">
              <Link to="/academics" className="link-underline">
                The academic programme
                <Icon name="arrow" size={15} className="btn__arrow" />
              </Link>
              <Link to="/connect#enquiry" className="link-underline">
                Contact a department
                <Icon name="arrow" size={15} className="btn__arrow" />
              </Link>
            </div>
          </Reveal>
        </div>

        <div className="shell">
          <Reveal className="photo-band">
            <MaskImage delay={0.06}>
              <figure className="photo-band__frame">
                <img
                  src={photos.scienceExhibition}
                  alt="Students presenting their project models at a science exhibition at Mayoor School"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>
                  <span className="label">Learning on show</span>
                  <span>Students present the work themselves.</span>
                </figcaption>
              </figure>
            </MaskImage>
          </Reveal>
        </div>
      </section>
    </>
  );
}
