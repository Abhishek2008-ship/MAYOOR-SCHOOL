import { Link } from 'react-router-dom';
import { Counter } from '../components/Counter';
import { FacilityList } from '../components/FacilityList';
import { Icon } from '../components/Icon';
import { ImageGallery } from '../components/ImageGallery';
import { Marquee } from '../components/Marquee';
import { MaskImage } from '../components/Motion';
import { Arch, YearSeal } from '../components/Ornaments';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { SectionHead } from '../components/SectionHead';
import { SplitHeading } from '../components/SplitHeading';
import { TiltCard } from '../components/TiltCard';
import { activities, houses, photos } from '../data/school';

const sport = [
  { name: 'Cricket', detail: 'A turf pitch on the Waddington Grounds' },
  { name: 'Football & hockey', detail: 'Grass fields' },
  { name: 'Basketball', detail: 'Two flood-lit courts' },
  { name: 'Tennis', detail: 'Two clay courts' },
  { name: 'Swimming', detail: 'A swimming complex on campus' },
  { name: 'Shooting', detail: 'A dedicated shooting range' },
  { name: 'Climbing', detail: 'A climbing wall' },
  { name: 'Skating', detail: 'A skating arena' },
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
        lede="Stone buildings, a great lawn and Madar Hill behind them — on one walkable campus."
        image={photos.arches}
        imageAlt="Mayoor School's stone academic blocks beside the lawn"
        imagePosition="center 58%"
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
                  The school stands on the historic Waddington Grounds, once among Mayo
                  College&rsquo;s finest football fields.
                </p>
              </Reveal>
            </div>

            <div className="campus-intro__media">
              <MaskImage delay={0.08}>
                <div className="campus-intro__frame">
                  <img
                    src={photos.courtyard}
                    alt="The cloistered courtyard and games court at Mayoor School"
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="campus-intro__frame-label">
                    <span className="label">The courtyard</span>
                    Arcades of local stone around the school court
                  </span>
                </div>
              </MaskImage>
              <div className="campus-intro__seal">
                <YearSeal />
              </div>
            </div>
          </div>

          <div className="facts campus-intro__facts">
            {campusStats.map((stat, index) => (
              <Reveal key={stat.label} delay={index * 0.05} className="fact">
                <span className="fact__figure">
                  <Counter value={stat.figure} />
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
            aside={<p className="lede">The science block, library, studios, halls and fields.</p>}
          />

          <div className="facilities-section__body">
            <MaskImage className="facilities-section__media" delay={0.05}>
              <TiltCard className="facilities-section__frame" max={5}>
                <img
                  src={photos.biologyLab}
                  alt="Students at microscope benches in the biology laboratory at Mayoor School"
                  loading="lazy"
                  decoding="async"
                />
                <span className="facilities-section__caption">
                  Practical work in the biology laboratory
                </span>
              </TiltCard>
            </MaskImage>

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
                Cricket, football, hockey, basketball, tennis, swimming, shooting, climbing and
                skating.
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

          <MaskImage className="sport__figure" delay={0.1}>
            <figure>
              <div className="sport__image">
                <img
                  src={photos.drill}
                  alt="Mayoor School students in formation on the field during a mass drill"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption>
                <span className="label">On the Grounds</span>
                A mass drill on the Waddington Grounds.
              </figcaption>
            </figure>
          </MaskImage>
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
                Inter-house competition runs across academics, sport and co-curricular life.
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

          <Reveal className="photo-band">
            <MaskImage delay={0.06}>
              <figure className="photo-band__frame">
                <img
                  src={photos.houseStands}
                  alt="Students of Mayoor School filling the stands in house colours"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>
                  <span className="label">Inter-house</span>
                  <span>The whole school, in house colours.</span>
                </figcaption>
              </figure>
            </MaskImage>
          </Reveal>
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
                From bird watching and robotics to Model United Nations and TEDx.
              </p>
            }
          />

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
            title="The school, frame by frame"
            aside={
              <p className="lede">
                Select an image to open it full screen; use the arrow keys to move between frames.
              </p>
            }
          />
          <ImageGallery />
          <p className="gallery-section__note">Images courtesy of Mayoor School.</p>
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
            <p className="body-copy">Alwar Gate, opposite the LIC office, in Ajmer.</p>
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
