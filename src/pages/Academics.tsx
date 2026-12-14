import { Link } from 'react-router-dom';
import { Counter } from '../components/Counter';
import { Icon } from '../components/Icon';
import { MaskImage } from '../components/Motion';
import { Arch, YearSeal } from '../components/Ornaments';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { SectionHead } from '../components/SectionHead';
import { SplitHeading } from '../components/SplitHeading';
import { StageTabs } from '../components/StageTabs';
import { philosophy, photos, streams, vision } from '../data/school';

const environment = [
  { figure: '61', label: 'Classrooms, each of 48 square metres' },
  { figure: '29', label: 'Laboratories, including computer labs' },
  { figure: '9', label: 'Science laboratories' },
  { figure: '41,898', label: 'Volumes in the library' },
];

const academicLife = [
  { title: 'Debate & MUN', body: 'English Debating, Model United Nations, quiz and TEDx.' },
  { title: 'Science & robotics', body: 'A robotics laboratory within the science and CIE block.' },
  {
    title: 'Beyond the syllabus',
    body: 'French and Global Citizens, beside the De Montfort School partnership.',
  },
];

export default function Academics() {
  return (
    <>
      <PageHeader
        index="02"
        eyebrow="Academics"
        lines={['The shape of a', 'Mayoor education']}
        lede="CBSE from Nursery to Class XII, with a Cambridge International pathway alongside."
        image={photos.chemistryLab}
        imageAlt="Students at practical work in a chemistry laboratory at Mayoor School"
        imagePosition="center 48%"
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
              <p className="philosophy__caption">The school&rsquo;s published vision</p>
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
            aside={<p className="lede">Select a stage to read what it holds.</p>}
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
                In Classes XI and XII students choose between Science, Commerce and Humanities.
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
              Elective combinations vary by year. Confirm current options with the school office.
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
                A registered Cambridge International School, offering CIE Secondary I and IGCSE
                alongside CBSE.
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
            aside={<p className="lede">Rooms, laboratories and a library of forty-one thousand volumes.</p>}
          />

          <div className="environment__grid">
            {environment.map((item, index) => (
              <Reveal key={item.label} delay={index * 0.06} className="environment__item">
                <span className="environment__figure">
                  <Counter value={item.figure} />
                </span>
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

          <Reveal>
            <MaskImage delay={0.06}>
              <figure className="environment__feature">
                <img
                  src={photos.robotics}
                  alt="Students building and testing robotics models in the school laboratory"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>
                  <span className="label">The robotics laboratory</span>
                  Models built and tested by students.
                </figcaption>
              </figure>
            </MaskImage>
          </Reveal>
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
            <p className="body-copy">108 teachers, with a senior management team published by the school.</p>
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
