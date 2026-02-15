import React from 'react';
import WikiImage from '../components/WikiImage';

function Stadium() {
  return (
    <section className="page">
      <p className="eyebrow">Stadium</p>
      <h2>Santiago Bernabeu</h2>
      <p className="lead">
        The Santiago Bernabeu is more than a stadium. It is a symbol of elite football culture and one of the most
        iconic venues in the sport.
      </p>

      <div className="feature-grid">
        <article className="card image-card">
          <WikiImage title="Santiago Bernabeu Stadium" alt="Santiago Bernabeu exterior" className="media-image" />
          <h3>Modern Arena</h3>
          <p>The renovated Bernabeu combines football history with modern architecture.</p>
        </article>
        <article className="card image-card">
          <WikiImage title="Real Madrid CF" alt="Real Madrid match atmosphere" className="media-image" />
          <h3>Legendary Atmosphere</h3>
          <p>European nights at Bernabeu are known for pressure, intensity, and comebacks.</p>
        </article>
      </div>

      <div className="grid-two">
        <article className="card">
          <h3>Location</h3>
          <p>Madrid, Spain</p>
        </article>
        <article className="card">
          <h3>Opened</h3>
          <p>December 14, 1947</p>
        </article>
        <article className="card">
          <h3>Capacity</h3>
          <p>Over 80,000 after modernization</p>
        </article>
        <article className="card">
          <h3>Identity</h3>
          <p>It is a home of elite football and a central part of Real Madrid culture.</p>
        </article>
      </div>
    </section>
  );
}

export default Stadium;
