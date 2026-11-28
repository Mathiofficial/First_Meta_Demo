
import Panorama from "./Panorama/Panorama";
import { ExploreProjectsButton } from "./ExploreProjectsButton";
import { ContactModalTrigger } from "./ContactModalTrigger";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="fm-hero" id="home">
      <Panorama />

      <div className="fm-hero-overlay" />

      <div className="fm-hero-content">
        <p className="fm-hero-label">
          FIRSTMETA INFRA SOLUTIONS
        </p>

        <h1>
          <span>Unlock Your</span>
          <span>Dream Home</span>
        </h1>

        <p className="fm-hero-description">
          Discover thoughtfully designed spaces and
          modern living experiences with First Meta.
        </p>

        <div className="fm-hero-buttons">
          <ExploreProjectsButton />

          <ContactModalTrigger className="fm-hero-secondary-btn">
            Get in Touch
          </ContactModalTrigger>
        </div>
      </div>

      <div className="fm-hero-scroll">
        SCROLL TO EXPLORE
      </div>
    </section>
  );
}
