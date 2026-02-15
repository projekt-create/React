import React from 'react';
import WikiImage from '../components/WikiImage';

function Home() {
  return (
    <section className="page hero-page">
      <p className="eyebrow">Welcome to the white side of football</p>
      <h2>Real Madrid: Glory, Tradition, and Ambition</h2>
      <p className="lead">
        Real Madrid Club de Futbol is one of the most decorated clubs in world football. Founded in 1902, the team
        built a global legacy with elite talent, unforgettable nights, and a winning mentality.
      </p>

      <div className="feature-grid">
        <article className="card image-card">
          <WikiImage title="Real Madrid CF" alt="Real Madrid crest" className="media-image" />
          <h3>Official Club Crest</h3>
          <p>Loaded directly from the internet using Wikipedia media data.</p>
        </article>

        <article className="card image-card">
          <WikiImage title="Santiago Bernabeu Stadium" alt="Santiago Bernabeu stadium" className="media-image" />
          <h3>Santiago Bernabeu</h3>
          <p>The iconic home stadium of Real Madrid.</p>
        </article>
      </div>

      <div className="stats-grid">
        <article className="card">
          <h3>15</h3>
          <p>UEFA Champions League titles</p>
        </article>
        <article className="card">
          <h3>36</h3>
          <p>La Liga championships</p>
        </article>
        <article className="card">
          <h3>120+</h3>
          <p>Years of football history</p>
        </article>
      </div>
    </section>
  );
}

export default Home;
