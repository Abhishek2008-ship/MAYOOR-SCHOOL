import { Link } from 'react-router-dom';
import { FacilityList } from '../components/FacilityList';
import { Icon } from '../components/Icon';
import { ImageGallery } from '../components/ImageGallery';
import { Marquee } from '../components/Marquee';
import { Arch, YearSeal } from '../components/Ornaments';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { SectionHead } from '../components/SectionHead';
import { SplitHeading } from '../components/SplitHeading';
import { TiltCard } from '../components/TiltCard';
import { activities, campusImages, houses } from '../data/school';

const sport = [
  { name: 'Cricket', detail: 'A turf pitch on the historic Waddington Grounds' },
  { name: 'Football & hockey', detail: 'Grass fields, formerly the best at Mayo College' },
  { name: 'Basketball', detail: 'Two flood-lit courts' },
  { name: 'Tennis', detail: 'Two clay courts' },
  { name: 'Swimming', detail: 'A swimming complex on campus' },
  { name: 'Shooting', detail: 'A dedicated shooting range' },
  { name: 'Climbing', detail: 'A climbing wall' },
  { name: 'Skating', detail: 'A skating arena' },
  { name: 'Table tennis', detail: 'Indoor table-tennis facility' },
  { name: 'Athletics', detail: 'Track and field on the school grounds' },
  { name: 'Pavilions', detail: 'The Mayoor and Sports pavilions' },
  { name: 'Curriculum sport', detail: 'Swimming, athletics, basketball, softball, handball, football, hockey, cricket, tennis and kho-kho' },
];

const campusStats: Array<{ figure: string; unit?: string; label: string }> = [
  { figure: '68,228', unit: 'm²', label: 'Campus area, including staff residences' },
  { figure: '61', label: 'Classrooms of 48 square metres each' },
  { figure: '29', label: 'Laboratories, including computer labs' },
  { figure: '41,898', label: 'Volumes in the school library' },
];

export default function CampusLife() {
  return (
    <>
      <PageHeader
        index="01"
        eyebrow="Campus Life"
        lines={['A campus made', 'for the whole day']}
        lede="Stone buildings, a great lawn and the ridge of Madar Hill behind them. Mayoor's campus is planned as one walkable whole — classrooms, laboratories, library, studios, fields and the amphitheatre that gathers the school."
        image={campusImages.building}
        imageAlt="Mayoor School's academic buildings across the playing field"
        imagePosition="60% center"
        meta={
          <>
            <span>Waddington Grounds</span>
            <span>Madar Hill</span>
            <span>Alwar Gate, Ajmer</span>
          </>
        }
      />

      {/* The campus */}
      <section className="section campus-intro">
        <div className="shell">
          <div className="campus-intro__grid">
            <div className="campus-intro__text">
              <Reveal>
                <p className="eyebrow">
                  <span className="eyebrow__index">01</span>
                  The Grounds
                </p>
                <SplitHeading
                  className="h2 campus-intro__title"
                  lines={['Sixty-eight thousand', 'square metres,', 'one school']}
                  accentWord="school"
                />
              </Reveal>
              <Reveal delay={0.1}>
                <p className="campus-intro__lede">
                  The school stands on the historic Waddington Grounds, at one time among the best
                  football grounds of Mayo College, and today counted among the best turf wickets in
                  Rajasthan.
                </p>
              </Reveal>
              <Reveal delay={0.16}>
                <p className="body-copy campus-intro__body">
                  Mayoor occupies a site of 68,228 square metres, including staff residences, on the
                  Mayo College campus along Ranade Marg — just opposite Mayo College itself. The
                  buildings are grouped into academic and administrative blocks, a science and CIE
                  block, studios for art and music, an infirmary and the halls and stages that hold
                  the school's assemblies and performances.
                </p>
              </Reveal>
            </div>

            <Reveal className="campus-intro__media" delay={0.1}>
              <div className="campus-intro__frame">
                <img
                  src={campusImages.hero}
                  alt="Aerial view of Mayoor School's campus with the Aravalli hills and Madar Hill behind"
                  loading="lazy"
                  decoding="async"
                />
                <span className="campus-intro__frame-label">
                  <span className="label">The campus</span>
                  From the south-east, with Madar Hill beyond
                </span>
              </div>
              <div className="campus-intro__seal">
                <YearSeal />
              </div>
            </Reveal>
          </div>

          <div className="facts campus-intro__facts">
            {campusStats.map((stat, index) => (
              <Reveal key={stat.label} delay={index * 0.05} className="fact">
                <span className="fact__figure">
                  {stat.figure}
                  {stat.unit ? <sup>{stat.unit}</sup> : null}
                </span>
                <span className="fact__label">{stat.label}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section className="section section--ivory-deep facilities-section" id="facilities">
        <div className="shell">
          <SectionHead
            index="02"
            eyebrow="Facilities"
            title="Rooms built for the work"
            aside={
              <p className="lede">
                Every facility below is listed by the school itself — the science block, the library,
                the art and music schools, the halls and the fields.
              </p>
            }
          />

          <div className="facilities-section__body">
            <Reveal className="facilities-section__media">
              <TiltCard className="facilities-section__frame" max={5}>
                <img
                  src={campusImages.building}
                  alt="The stone colonnade and red-roofed hall at Mayoor School, Ajmer"
                  loading="lazy"
                  decoding="async"
                />
                <span className="facilities-section__caption">
                  The academic blocks and hall, seen from the field
                </span>
              </TiltCard>
            </Reveal>

            <div className="facilities-section__list">
              <FacilityList />
            </div>
          </div>
        </div>
      </section>

      {/* Sport */}
      <section className="section section--dark sport" id="sport">
        <div className="shell">
          <SectionHead
            index="03"
            eyebrow="Sport & Grounds"
            title="Somewhere to play, every afternoon"
            aside={
              <p className="lede">
                Diversified sport has been a hallmark of the institution since its founding. The
                grounds carry cricket, football, hockey, basketball, tennis, swimming, shooting,
                climbing and skating.
              </p>
            }
          />

          <div className="sport__grid">
            {sport.map((item, index) => (
              <Reveal key={item.name} delay={(index % 4) * 0.05} className="sport__item">
                <span className="sport__index">{String(index + 1).padStart(2, '0')}</span>
                <h3 className="sport__name">{item.name}</h3>
                <p className="sport__detail">{item.detail}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="sport__figure" delay={0.1}>
            <figure>
              <div className="sport__image">
                <img
                  src={campusImages.grounds}
                  alt="Mayoor School students in house colours performing on the field during the annual sports day"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption>
                <span className="label">Annual Sports Day</span>
                Houses on parade — Chittorgarh, Ranthambore, Mehrangarh and Kumbhalgarh.
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* Houses */}
      <section className="section houses-section" id="houses">
        <div className="shell">
          <SectionHead
            index="04"
            eyebrow="The House System"
            title="Four forts, four houses"
            aside={
              <p className="lede">
                The school's houses take their names from the forts of Rajasthan. Inter-house
                competition runs across academics, sport and co-curricular life.
              </p>
            }
          />

          <div className="houses">
            {houses.map((house, index) => (
              <Reveal key={house.name} delay={index * 0.06} className="house">
                <span className="house__roman">{['I', 'II', 'III', 'IV'][index]}</span>
                <Arch className="house__arch" />
                <h3 className="house__name">{house.name}</h3>
                <p className="house__note">{house.note}</p>
                <span className="house__line" aria-hidden="true" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Activities */}
      <section className="section section--ivory-deep activities-section" id="activities">
        <div className="shell">
          <SectionHead
            index="05"
            eyebrow="Activities"
            title="More than two dozen pursuits"
            aside={
              <p className="lede">
                The school publishes a long list of co-curricular activities. These are the names it
                uses — from bird watching and robotics to Model United Nations and TEDx.
              </p>
            }
          />

          <Reveal>
            <ul className="activity-chips">
              {activities.map((activity) => (
                <li key={activity}>
                  <span className="activity-chips__dot" aria-hidden="true" />
                  {activity}
                </li>
              ))}
            </ul>
          </Reveal>

          <div className="activities-section__marquee">
            <Marquee items={activities} duration={70} />
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="section section--dark gallery-section" id="gallery">
        <div className="shell">
          <SectionHead
            index="06"
            eyebrow="Gallery"
            title="The school, in three frames"
            aside={
              <p className="lede">
                The campus, the grounds and the community. Select an image to view it full screen;
                use the arrow keys to move between frames.
              </p>
            }
          />
          <ImageGallery />
          <p className="gallery-section__note">
            Images courtesy of Mayoor School. Further photography is available from the school
            directly.
          </p>
        </div>
      </section>

      <section className="page-cta">
        <div className="shell page-cta__inner">
          <Reveal>
            <p className="eyebrow">
              <span className="eyebrow__index">07</span>
              Visit
            </p>
            <SplitHeading
              className="h2 page-cta__title"
              lines={['Come and see', 'it for yourself']}
            />
          </Reveal>
          <Reveal delay={0.1} className="page-cta__aside">
            <p className="body-copy">
              The school is at Alwar Gate, opposite the LIC office, on the Mayo College campus in
              Ajmer.
            </p>
            <div className="page-cta__actions">
              <Link to="/connect#visit" className="btn btn--ink">
                Plan a visit
                <Icon name="arrow" size={15} className="btn__arrow" />
              </Link>
              <Link to="/academics" className="link-underline page-cta__link">
                Academics
                <Icon name="arrow" size={15} className="btn__arrow" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
