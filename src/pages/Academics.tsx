import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { Arch, YearSeal } from '../components/Ornaments';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { SectionHead } from '../components/SectionHead';
import { SplitHeading } from '../components/SplitHeading';
import { StageTabs } from '../components/StageTabs';
import { campusImages, philosophy, streams, vision } from '../data/school';

const environment = [
  { figure: '61', label: 'Classrooms, each of 48 square metres' },
  { figure: '29', label: 'Laboratories, including computer labs' },
  { figure: '9', label: 'Science laboratories — three each for Physics, Chemistry and Biology' },
  { figure: '41,898', label: 'Volumes in the library, with an OPAC and digital library' },
];

const academicLife = [
  {
    title: 'Debate & MUN',
    body: 'English Debating and Model United Nations are long-standing parts of the calendar, alongside the school’s quiz and TEDx programmes.',
  },
  {
    title: 'Science & robotics',
    body: 'A robotics laboratory sits within the science and CIE block, and nine science laboratories support practical work from the middle school upward.',
  },
  {
    title: 'Global citizens',
    body: 'The Global Citizens and French clubs sit beside an international partnership with The De Montfort School in Evesham, England.',
  },
  {
    title: 'Arts & culture',
    body: 'The Kotah Art School and the Music School carry studio teaching, with dance, dramatics and theatre in the co-curricular list.',
  },
];

export default function Academics() {
  return (
    <>
      <PageHeader
        index="02"
        eyebrow="Academics"
        lines={['The shape of a', 'Mayoor education']}
        lede="A CBSE curriculum from Nursery to Class XII, with a Cambridge International pathway alongside it. Four stages, taught by 108 teachers, within a school that has always measured itself on more than results."
        image={campusImages.hero}
        imageAlt="Mayoor School campus and grounds"
        imagePosition="center 45%"
        meta={
          <>
            <span>CBSE 1730037</span>
            <span>Cambridge IN920</span>
            <span>Nursery – Class XII</span>
          </>
        }
      />

      {/* Philosophy */}
      <section className="section philosophy">
        <div className="shell">
          <div className="philosophy__grid">
            <Reveal className="philosophy__mark">
              <YearSeal className="philosophy__seal" />
              <p className="philosophy__caption">
                The school&rsquo;s published vision, in its own words
              </p>
            </Reveal>

            <div className="philosophy__text">
              <Reveal>
                <p className="eyebrow">
                  <span className="eyebrow__index">01</span>
                  Academic Philosophy
                </p>
                <SplitHeading
                  className="h2 philosophy__title"
                  lines={['A balanced', 'individual, rooted', 'and outward-looking']}
                  accentWord="outward-looking"
                />
              </Reveal>

              <Reveal delay={0.1}>
                <blockquote className="philosophy__quote">&ldquo;{vision}&rdquo;</blockquote>
              </Reveal>

              <Reveal delay={0.16}>
                <p className="body-copy philosophy__body">{philosophy}</p>
              </Reveal>

              <Reveal delay={0.2}>
                <p className="body-copy philosophy__body">
                  In practice that means a curriculum taught for understanding, a rigorous
                  co-curricular calendar, and a school that describes itself as progressive while
                  keeping the courtesies and habits of a public school.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Stages */}
      <section className="section section--dark stages-section" id="curriculum">
        <div className="shell">
          <SectionHead
            index="02"
            eyebrow="The Curriculum"
            title="Four stages, one thread"
            aside={
              <p className="lede">
                Pre-Primary and Primary, Middle School from Classes VI to VIII, Secondary, and Senior
                Secondary in Classes XI and XII. Select a stage to read what it holds.
              </p>
            }
          />
          <StageTabs withLink={false} />
        </div>
      </section>

      {/* Streams */}
      <section className="section streams-section" id="streams">
        <div className="shell">
          <SectionHead
            index="03"
            eyebrow="Senior Secondary"
            title="Three streams, considered choices"
            aside={
              <p className="lede">
                In Classes XI and XII students choose between Science, Commerce and Humanities. The
                subject combinations below reflect the school&rsquo;s published +2 course
                information.
              </p>
            }
          />

          <div className="streams">
            {streams.map((stream, index) => (
              <Reveal key={stream.name} delay={index * 0.08} className="stream-card">
                <div className="stream-card__head">
                  <span className="stream-card__index">0{index + 1}</span>
                  <h3 className="stream-card__name">{stream.name}</h3>
                </div>
                <ul className="stream-card__subjects">
                  {stream.subjects.map((subject) => (
                    <li key={subject}>{subject}</li>
                  ))}
                </ul>
                <span className="stream-card__rule" aria-hidden="true" />
              </Reveal>
            ))}
          </div>

          <Reveal>
            <p className="streams-section__note">
              Elective combinations vary by year. Confirm current options with the school office
              before applying.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Cambridge */}
      <section className="section section--dark cambridge">
        <div className="shell cambridge__grid">
          <div className="cambridge__text">
            <Reveal>
              <p className="eyebrow">
                <span className="eyebrow__index">04</span>
                International
              </p>
              <SplitHeading
                className="h2 cambridge__title"
                lines={['A second road', 'through the syllabus']}
                accentWord="second"
              />
            </Reveal>
            <Reveal delay={0.1}>
              <p className="lede cambridge__lede">
                Mayoor is a registered Cambridge International School, offering the Cambridge
                pathway alongside CBSE — including the CIE Secondary I programme and IGCSE.
              </p>
            </Reveal>
            <Reveal delay={0.16}>
              <dl className="cambridge__facts">
                <div>
                  <dt>Cambridge registration</dt>
                  <dd>IN920</dd>
                </div>
                <div>
                  <dt>CBSE affiliation</dt>
                  <dd>1730037 · to 2030</dd>
                </div>
                <div>
                  <dt>International partner</dt>
                  <dd>The De Montfort School, Evesham</dd>
                </div>
              </dl>
            </Reveal>
          </div>

          <Reveal className="cambridge__ornament" delay={0.1}>
            <Arch className="cambridge__arch" />
            <span className="cambridge__ornament-label">Cambridge International · IN920</span>
          </Reveal>
        </div>
      </section>

      {/* Learning environment */}
      <section className="section environment">
        <div className="shell">
          <SectionHead
            index="05"
            eyebrow="Learning Environment"
            title="Where the teaching happens"
            aside={
              <p className="lede">
                Sixty-one classrooms, twenty-nine laboratories and a library of more than forty-one
                thousand volumes — all reported by the school in its public disclosure.
              </p>
            }
          />

          <div className="environment__grid">
            {environment.map((item, index) => (
              <Reveal key={item.label} delay={index * 0.06} className="environment__item">
                <span className="environment__figure">{item.figure}</span>
                <p className="environment__label">{item.label}</p>
              </Reveal>
            ))}
          </div>

          <div className="academic-life">
            {academicLife.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.06} className="academic-life__item">
                <span className="academic-life__index">0{index + 1}</span>
                <h3 className="academic-life__title">{item.title}</h3>
                <p className="academic-life__body">{item.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="page-cta page-cta--dark">
        <div className="shell page-cta__inner">
          <Reveal>
            <p className="eyebrow">
              <span className="eyebrow__index">06</span>
              Next
            </p>
            <SplitHeading className="h2 page-cta__title" lines={['The people', 'who teach here']} />
          </Reveal>
          <Reveal delay={0.1} className="page-cta__aside">
            <p className="body-copy">
              One hundred and eight teachers, with a senior management team published by the school.
            </p>
            <div className="page-cta__actions">
              <Link to="/faculty" className="btn">
                Meet the faculty
                <Icon name="arrow" size={15} className="btn__arrow" />
              </Link>
              <Link to="/connect" className="link-underline page-cta__link">
                Contact the school
                <Icon name="arrow" size={15} className="btn__arrow" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
