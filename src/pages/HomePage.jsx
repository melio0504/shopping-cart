import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <>
      <section className="hero-section">
        <div className="hero-overlay" />
        <div className="container hero-content">
          <p className="eyebrow">New Season</p>
          <h1>Waste Money. Buy More. Legit None.</h1>
          <p className="hero-copy">
            Random items that I get in some FakeStore APIs. Would you buy it? 🥺
          </p>
          <Link to="/shop" className="cta-button cta-large">
            Wanna see it?
          </Link>
        </div>
      </section>

      <section className="container feature-section">
        <article>
          <h2>Are you</h2>
          <p>
            Hmmmm.
          </p>
        </article>
        <article>
          <h2>Gonna</h2>
          <p>
            Maybe not.
          </p>
        </article>
        <article>
          <h2>Read This?</h2>
          <p>
            Yeah I think so.
          </p>
        </article>
      </section>
    </>
  );
}
