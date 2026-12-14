import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { Counter } from '../components/Counter';
import { FacilityList } from '../components/FacilityList';
import { Hero } from '../components/Hero';
import { Icon } from '../components/Icon';
import { Marquee } from '../components/Marquee';
import { MaskImage } from '../components/Motion';
import { MountainRidge, YearSeal, Arch } from '../components/Ornaments';
import { Reveal, RevealRule } from '../components/Reveal';
import { SectionHead } from '../components/SectionHead';
import { SplitHeading } from '../components/SplitHeading';
import { StageTabs } from '../components/StageTabs';
import { TiltCard } from '../components/TiltCard';
import { Orbital } from '../components/ThreeElements/Orbital';
import { activities, facts, houses, leadership, milestones, photos, school, vision } from '../data/school';

const EASE = [0.16, 1, 0.3, 1] as const;

function initials(name: string) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2);
}

/* ------------------------------------------------------------------ */
/* 02 — Legacy timeline                                                */
/* ------------------------------------------------------------------ */

function Timeline() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 72%', 'end 78%'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 26, mass: 0.4 });
  const progressOpacity = useTransform(scrollYProgress, [0, 0.04, 0.96, 1], [0, 1, 1, 0.5]);

  return (
    <div className="timeline">
      <aside className="timeline__aside">
        <YearSeal className="timeline__seal" />
        <p className="timeline__quote">&ldquo;{vision}&rdquo;</p>
        <span className="timeline__caption">The school&rsquo;s published vision</span>
      </aside>

      <div className="timeline__list" ref={ref}>
        <motion.div
          className="timeline__spine"
          style={reduced ? undefined : { opacity: progressOpacity }}
          aria-hidden="true"
        >
          <motion.span
            className="timeline__spine-fill"
            style={reduced ? { scaleY: 1 } : { scaleY }}
          />
        </motion.div>

        {milestones.map((milestone, index) => (
          <Reveal key={milestone.title} delay={0.05} className="milestone">
            <div className="milestone__marker" aria-hidden="true">
              <span />
            </div>
            <div className="milestone__body">
              <div className="milestone__top">
                <span className="milestone__date">{milestone.marker}</span>
                <span className="milestone__count">{String(index + 1).padStart(2, '0')}</span>
              </div>
              <h3 className="milestone__title">{milestone.title}</h3>
              <p className="milestone__text">{milestone.body}</p>
              <span className="milestone__detail">{milestone.detail}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function Home() {
  const reduced = useReducedMotion();

  return (
    <>
      <Hero />

      {/* ---------------- 01 Introduction ---------------- */}
      <section className="section intro" id="introduction">
        <div className="shell">
          <div className="intro__grid">
            <div className="intro__text">
              <Reveal>
                <p className="eyebrow">
                  <span className="eyebrow__index">01</span>
                  The Idea of Mayoor
                </p>
                <SplitHeading
                  lines={['An education', 'with a long', 'memory.']}
                  accentWord="memory"
                  className="h2 intro__title"
                />
              </Reveal>

              <Reveal delay={0.1}>
                <p className="intro__lede">
                  Founded in 1980, and still teaching on the same grounds beside Mayo College.
                </p>
              </Reveal>

              <Reveal delay={0.16}>
                <div className="intro__body">
                  <p>
                    It opened on the Waddington Grounds with 186 children and seven teachers. Four
                    decades later the aim is unchanged: educate the whole person, and do it with
                    courtesy.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.2}>
                <div className="intro__links">
                  <Link to="/academics" className="link-underline">
                    Our academic philosophy
                    <Icon name="arrow" size={15} className="btn__arrow" />
                  </Link>
                  <Link to="/faculty" className="link-underline">
                    The people who teach here
                    <Icon name="arrow" size={15} className="btn__arrow" />
                  </Link>
                </div>
              </Reveal>
            </div>

            <div className="intro__media">
              <MaskImage delay={0.05}>
                <TiltCard className="intro__frame intro__frame--main" max={4}>
                  <img
                    src={photos.scienceBlock}
                    alt="The Science and CIE block at Mayoor School, a stone building beside the lawn"
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="intro__frame-label">The academic blocks</span>
                </TiltCard>
              </MaskImage>

              <TiltCard className="intro__frame intro__frame--small" max={5}>
                <MaskImage className="intro__frame__mask" delay={0.12} inset={10}>
                  <img
                    src={photos.fieldRunning}
                    alt="Students of Mayoor School running with house flags across the field"
                    loading="lazy"
                    decoding="async"
                  />
                </MaskImage>
              </TiltCard>

              <div className="intro__seal">
                <YearSeal />
              </div>
            </div>
          </div>

          <RevealRule className="intro__rule" />

          <div className="facts">
            {facts.map((fact, index) => (
              <Reveal key={fact.label} delay={index * 0.05} className="fact">
                <span className="fact__figure">
                  <Counter value={fact.figure} />
                  {'unit' in fact && fact.unit ? <sup>{fact.unit}</sup> : null}
                </span>
                <span className="fact__label">{fact.label}</span>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <p className="facts__source">Figures as published by the school.</p>
          </Reveal>
        </div>
      </section>

      {/* ---------------- 02 Legacy ---------------- */}
      <section className="section section--dark legacy" id="legacy">
        <div className="shell">
          <SectionHead
            index="02"
            eyebrow="Heritage"
            title="Our Legacy"
            aside={
              <>
                <p className="lede">Four decades of one idea: educate the whole person.</p>
                <Link to="/campus-life" className="link-underline legacy__link">
                  See the campus today
                  <Icon name="arrow" size={15} className="btn__arrow" />
                </Link>
              </>
            }
          />
          <Timeline />
        </div>
        <MountainRidge className="ridge--ivory" />
      </section>

      {/* ---------------- 03 Campus Life ---------------- */}
      <section className="section campus" id="campus">
        <div className="shell">
          <SectionHead
            index="03"
            eyebrow="Campus Life"
            title="A campus for the whole day"
            aside={
              <p className="lede">
                Classrooms, laboratories, studios and fields on sixty-eight thousand square metres,
                planned as one walkable whole.
              </p>
            }
          />

          <div className="campus__body">
            <div className="campus__media">
              <MaskImage>
                <TiltCard className="campus__frame campus__frame--tall" max={5}>
                  <img
                    src={photos.drill}
                    alt="Students of Mayoor School in formation on the playing field during a mass drill"
                    style={{ objectPosition: 'center 46%' }}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="campus__frame-caption">
                    <span className="label">Madar Hill</span>
                    <span>The campus from the south-east</span>
                  </span>
                </TiltCard>
              </MaskImage>

              <div className="campus__stack">
                <MaskImage delay={0.12} inset={12}>
                  <TiltCard className="campus__frame campus__frame--wide" max={5}>
                    <img
                      src={photos.colonnade}
                      alt="The covered colonnade walkway between the academic blocks at Mayoor School"
                      loading="lazy"
                      decoding="async"
                    />
                  </TiltCard>
                </MaskImage>
                <div className="campus__stat">
                  <span className="campus__stat-figure">29</span>
                  <span className="campus__stat-label">
                    Laboratories, including computer labs
                  </span>
                </div>
              </div>
            </div>

            <div className="campus__list">
              <p className="campus__list-title">Choose a part of the campus</p>
              <FacilityList />
              <Link to="/campus-life" className="link-underline campus__link">
                Explore campus life
                <Icon name="arrow" size={15} className="btn__arrow" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- 04 Academics ---------------- */}
      <section className="section section--dark academics" id="academics">
        <div className="shell">
          <SectionHead
            index="04"
            eyebrow="Academics"
            title="Four stages, one thread"
            aside={
              <p className="lede">
                CBSE from Nursery to Class XII, with a Cambridge International pathway alongside.
              </p>
            }
          />

          <StageTabs />

          <div className="academics__foot">
            <Reveal className="academics__foot-item">
              <span className="academics__foot-label">Affiliation</span>
              <span className="academics__foot-value">CBSE 1730037</span>
              <span className="academics__foot-note">Valid to 31 March 2030</span>
            </Reveal>
            <Reveal delay={0.06} className="academics__foot-item">
              <span className="academics__foot-label">International</span>
              <span className="academics__foot-value">Cambridge IN920</span>
              <span className="academics__foot-note">Registered Cambridge International School</span>
            </Reveal>
            <Reveal delay={0.12} className="academics__foot-item">
              <span className="academics__foot-label">Teaching faculty</span>
              <span className="academics__foot-value">108 teachers</span>
              <span className="academics__foot-note">28 PGT · 36 TGT · 44 PRT</span>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------------- Interlude: life in three frames ---------------- */}
      <section className="interlude" id="life" aria-label="Life at Mayoor, in photographs">
        <div className="shell interlude__grid">
          <div className="interlude__stack">
            <MaskImage className="interlude__frame interlude__frame--main">
              <img
                src={photos.robotics}
                alt="Students building and testing robotics models in the school laboratory"
                loading="lazy"
                decoding="async"
              />
            </MaskImage>
            <MaskImage className="interlude__frame interlude__frame--overlay" delay={0.14} inset={12}>
              <img
                src={photos.cricket}
                alt="A Mayoor School batsman playing a shot on the turf cricket wicket"
                loading="lazy"
                decoding="async"
              />
            </MaskImage>
            <MaskImage className="interlude__frame interlude__frame--peek" delay={0.24} inset={14}>
              <img
                src={photos.artSchool}
                alt="Framed student artwork on the walls of the Kotah Art School"
                loading="lazy"
                decoding="async"
              />
            </MaskImage>
          </div>

          <div className="interlude__text">
            <Reveal>
              <p className="eyebrow">Life at Mayoor</p>
              <SplitHeading
                className="h2 interlude__title"
                lines={['Three rooms,', 'one afternoon.']}
                accentWord="afternoon."
              />
            </Reveal>
            <Reveal delay={0.1}>
              <ul className="interlude__keys">
                <li>
                  <span className="label">01</span>
                  <span>
                    <strong>The robotics laboratory</strong> — models built and tested by students.
                  </span>
                </li>
                <li>
                  <span className="label">02</span>
                  <span>
                    <strong>The Kotah Art School</strong> — studio space for the visual arts.
                  </span>
                </li>
                <li>
                  <span className="label">03</span>
                  <span>
                    <strong>The Waddington Grounds</strong> — cricket on a turf wicket.
                  </span>
                </li>
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------------- 05 Beyond classrooms ---------------- */}
      <section className="section beyond" id="beyond">
        <div className="shell">
          <SectionHead
            index="05"
            eyebrow="Beyond Classrooms"
            title="The rest of the education"
            aside={
              <p className="lede">
                Four houses named for the forts of Rajasthan, and more than two dozen pursuits around
                them.
              </p>
            }
          />

          <div className="houses">
            {houses.map((house, index) => (
              <Reveal key={house.name} delay={index * 0.07} className="house">
                <span className="house__roman">{['I', 'II', 'III', 'IV'][index]}</span>
                <Arch className="house__arch" />
                <h3 className="house__name">{house.name}</h3>
                <p className="house__note">{house.note}</p>
                <span className="house__line" aria-hidden="true" />
              </Reveal>
            ))}
          </div>

          <div className="beyond__marquee">
            <p className="beyond__marquee-label">Co-curricular life at Mayoor</p>
            <Marquee items={activities} duration={58} />
          </div>

          <Reveal className="beyond__foot">
            <Link to="/campus-life#activities" className="link-underline">
              Activities &amp; houses
              <Icon name="arrow" size={15} className="btn__arrow" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ---------------- 06 Faculty ---------------- */}
      <section className="section faculty-strip" id="faculty">
        <div className="shell">
          <div className="faculty-strip__head">
            <Reveal>
              <p className="eyebrow">
                <span className="eyebrow__index">06</span>
                Our Faculty
              </p>
              <SplitHeading lines={['The people who', 'hold the standard']} className="h2" />
            </Reveal>
            <Reveal delay={0.1} className="faculty-strip__aside">
              <p className="body-copy">
                108 teachers, led by the senior management team the school publishes. Portraits are
                not reproduced here.
              </p>
              <Link to="/faculty" className="link-underline">
                Meet the faculty
                <Icon name="arrow" size={15} className="btn__arrow" />
              </Link>
            </Reveal>
          </div>

          <div className="faculty-grid">
            {leadership.map((person, index) => (
              <Reveal key={person.name} delay={index * 0.06} className="faculty-card">
                <span className="faculty-card__monogram" aria-hidden="true">
                  {initials(person.name)}
                </span>
                <div className="faculty-card__text">
                  <h3 className="faculty-card__name">{person.name}</h3>
                  <p className="faculty-card__role">{person.role}</p>
                  {person.note ? <p className="faculty-card__note">{person.note}</p> : null}
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="photo-band">
            <MaskImage delay={0.06}>
              <figure className="photo-band__frame">
                <img
                  src={photos.teaching}
                  alt="A teacher talking with a group of students around a table at Mayoor School"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>
                  <span className="label">In the classroom</span>
                  <span>Small groups, close attention.</span>
                </figcaption>
              </figure>
            </MaskImage>
          </Reveal>
        </div>
      </section>

      {/* ---------------- 07 Admissions ---------------- */}
      <section className="admissions" id="admissions">
        <Orbital className="admissions__orb" />
        <Arch className="admissions__arch" />
        <div className="shell admissions__inner">
          <Reveal>
            <p className="eyebrow">
              <span className="eyebrow__index">07</span>
              Admissions
            </p>
          </Reveal>

          <SplitHeading
            as="h2"
            className="display admissions__title"
            lines={['Begin Your', 'Journey With Mayoor']}
            accentWord="Mayoor"
          />

          <Reveal delay={0.12}>
            <p className="admissions__lede">
              Nursery to Class XII, through the school&rsquo;s own admissions portal.
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="admissions__actions">
              <a
                className="btn btn--solid"
                href={school.admissionsPortal}
                target="_blank"
                rel="noreferrer noopener"
              >
                Explore Admissions
                <Icon name="arrowUpRight" size={15} className="btn__arrow" />
              </a>
              <Link to="/connect#enquiry" className="btn">
                Ask a question
                <Icon name="arrow" size={15} className="btn__arrow" />
              </Link>
            </div>
          </Reveal>

          <div className="admissions__meta">
            {[
              { label: 'Entry', value: 'Nursery – Class XII' },
              { label: 'Boards', value: 'CBSE · Cambridge' },
              { label: 'Portal', value: 'admissions.mayoorschool.org' },
            ].map((item, index) => (
              <Reveal key={item.label} delay={0.24 + index * 0.05} className="admissions__meta-item">
                <span className="admissions__meta-label">{item.label}</span>
                <span className="admissions__meta-value">{item.value}</span>
              </Reveal>
            ))}
          </div>
        </div>

        <motion.div
          className="admissions__marquee"
          initial={reduced ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: EASE }}
        >
          <Marquee
            items={['Where Excellence Meets Legacy', 'Ajmer, Rajasthan', 'Founded 1980']}
            duration={40}
          />
        </motion.div>
      </section>
    </>
  );
}
