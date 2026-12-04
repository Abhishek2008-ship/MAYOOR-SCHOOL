import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { Arch } from '../components/Ornaments';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { SectionHead } from '../components/SectionHead';
import { SplitHeading } from '../components/SplitHeading';
import { campusImages, departments, leadership, school } from '../data/school';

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
        lede="One hundred and eight teachers — 28 Post Graduate Teachers, 36 Trained Graduate Teachers and 44 Primary Teachers — led by a senior management team whose names and roles are published by the school."
        image={campusImages.grounds}
        imageAlt="Mayoor School students on the field"
        imagePosition="center 40%"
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
            aside={
              <p className="lede">
                Names, roles and qualifications below are reproduced from the school&rsquo;s
                published senior management and disclosure pages.
              </p>
            }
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
              Portraits of individual staff members are not reproduced on this site. The school
              publishes its own staff directory at{' '}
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
            aside={
              <p className="lede">
                Mayoor&rsquo;s teaching body is organised into subject departments, each led within
                the school&rsquo;s academic structure. The subjects below reflect the school&rsquo;s
                published curriculum.
              </p>
            }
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
                Individual faculty members are not listed by name here, because the school does not
                publish a complete teaching register. Current staff can be reached through the school
                office.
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
              The school reports a faculty of 108 teachers across its senior secondary, secondary
              and primary sections. Its stated mission includes the professional development of
              teaching staff, and its published programme notes describe subject specialists
              carrying the sciences, humanities, languages, commerce and the arts.
            </p>
            <p className="body-copy">
              Long service is common at Mayoor. The school began with seven teachers in 1980; the
              community it describes today numbers more than ninety, teaching a student body of over
              two thousand.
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
      </section>
    </>
  );
}
