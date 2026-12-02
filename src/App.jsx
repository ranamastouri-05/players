
import Navbar from "./components/Navbar";
import PlayersList from "./components/PlayerList";
import "./App.css";

function App() {

  return (
    <div className="website">

      <Navbar />

      {/* HERO SECTION */}
      <section className="hero" id="home">

        <div className="hero-content">

          <span className="hero-label">
            THE HOME OF CHAMPIONS
          </span>

          <h1>
            HALA <span>MADRID.</span>
          </h1>

          <p>
            One club. One legacy. A squad built for greatness.
          </p>

          <a href="#squad" className="hero-button">
            EXPLORE THE SQUAD
          </a>

        </div>

        <div className="hero-overlay"></div>

      </section>

      {/* PLAYERS */}
      <PlayersList />

      {/* ABOUT SECTION */}
      <section className="about-section" id="about">

        <h2>MORE THAN A CLUB.</h2>

        <p>
          Real Madrid is a symbol of excellence,
          passion and football history.
          Discover the stars who wear the white jersey.
        </p>

      </section>

      {/* FOOTER */}
      <footer>
        <h3>REAL MADRID</h3>
        <p>HALA MADRID Y NADA MÁS.</p>
        <small>© 2026 Real Madrid Fan Project</small>
      </footer>

    </div>
  );
}

export default App;

