import './hero.css';

const Hero = () => {
  return (
    <div className="hero-boxer-container">
      <div className="hero-content-grid">
        <div className="left-panel">
          <h1 className="main-title">
            UNLEASH YOUR <span>– INNER CHAMPION.</span>
          </h1>

          <p className="hero-para">
            Diam faucibus praesent aliquam nulla tortor dolor tristique
            leo. Sed lacus enim vivamus urna aliquam aenean venenatis.
            Aliquam.
          </p>
        </div>

        <div className="boxer-panel">
          <img
            src="https://netizensstore.com/gymfit_theme/html/boxing/assets/images/banner-img.webp"
            alt="Boxer"
            width="913"
            height="943"
            className="boxer-img"
          />
        </div>

        <div className="stats-panel">
          <div className="stat-item">
            <h2>0+</h2>
            <p>PRO TRAINERS</p>
          </div>

          <div className="stat-item">
            <h2>0K+</h2>
            <p>FIGHTERS TRAINED</p>
          </div>

          <div className="stat-item">
            <h2>0K+</h2>
            <p>HOURS OF CONTENT</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;