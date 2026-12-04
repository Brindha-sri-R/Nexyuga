import ActionButton from '../../COMPONENTS/action_button';
import Marquee from '../../COMPONENTS/marquee';
import PillBadge from '../../COMPONENTS/pill_badge';
import './home_page.css';

export default function HomePage({ onNavigate }) {
  return (
    <div className="reveal">
      <section className="home-hero">
        <div className="container home-hero__inner">
          <PillBadge label="Welcome to Nexyuga" />
          <h1 className="home-hero__title">
            Inclusive Learning Solutions Built for Every Ability.
          </h1>
          <p className="home-hero__desc">
            Nexyuga builds affordable, tactile-audio assistive learning products
            that empower children and learners with diverse abilities to explore
            and learn independently.
          </p>
          <div className="home-hero__actions">
            <ActionButton
              label="Explore Our Journey"
              variant="green"
              onClick={() => onNavigate('our-journey')}
            />
            <ActionButton
              label="Explore Products"
              variant="white"
              onClick={() => onNavigate('products')}
            />
          </div>
        </div>
      </section>

      <Marquee />
    </div>
  );
}
