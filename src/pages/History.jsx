import React from 'react';
import championsLeagueImg from '../assets/trophies/UEFA Champions League.jpeg';
import laLigaImg from '../assets/trophies/Real-Madrid-laliga.jpeg';
import copaDelReyImg from '../assets/trophies/Copa del Rey.jpeg';
import supercopaEspanaImg from '../assets/trophies/Real-Madrid-spanish.jpeg';
import uefaSuperCupImg from '../assets/trophies/Real-Madrid-UEFA.jpeg';
import fifaClubWorldCupImg from '../assets/trophies/FIFA Club World Cup.jpeg';
import intercontinentalCupImg from '../assets/trophies/Intercontinental Cup.jpeg';
import uefaCupImg from '../assets/trophies/UEFA Cup.jpeg';

const timeline = [
  {
    year: '1902',
    title: 'Club Foundation',
    detail: 'Madrid Football Club is founded, starting a journey that will shape modern football.',
  },
  {
    year: '1956',
    title: 'European Dominance Begins',
    detail: 'Real Madrid wins the first European Cup and launches an era of continental success.',
  },
  {
    year: '2000s',
    title: 'Galacticos Era',
    detail: 'The club attracts global stars and strengthens its identity as a world football brand.',
  },
  {
    year: '2014-2024',
    title: 'Modern Golden Age',
    detail: 'Multiple Champions League trophies confirm Real Madrid as the kings of Europe.',
  },
];

const trophies = [
  { name: 'UEFA Champions League', wins: '15 titles', image: championsLeagueImg },
  { name: 'La Liga', wins: '36 titles', image: laLigaImg },
  { name: 'Copa del Rey', wins: '20 titles', image: copaDelReyImg },
  { name: 'Supercopa de Espana', wins: '13 titles', image: supercopaEspanaImg },
  { name: 'UEFA Super Cup', wins: '6 titles', image: uefaSuperCupImg },
  { name: 'FIFA Club World Cup', wins: '5 titles', image: fifaClubWorldCupImg },
  { name: 'Intercontinental Cup', wins: '3 titles', image: intercontinentalCupImg },
  { name: 'UEFA Cup', wins: '2 titles', image: uefaCupImg },
];

function History() {
  return (
    <section className="page">
      <p className="eyebrow">History</p>
      <h2>The Road to Greatness</h2>
      <p className="lead">From local beginnings to worldwide recognition, each generation added another chapter.</p>

      <div className="timeline">
        {timeline.map((item) => (
          <article className="card timeline-item" key={item.year}>
            <span>{item.year}</span>
            <h3>{item.title}</h3>
            <p>{item.detail}</p>
          </article>
        ))}
      </div>

      <p className="eyebrow section-space">Trophies</p>
      <h2>Major Trophies Won by Real Madrid</h2>
      <p className="lead">Each trophy below has its own local image card, as requested.</p>

      <div className="trophy-grid">
        {trophies.map((trophy) => (
          <article className="card trophy-card" key={trophy.name}>
            <img src={trophy.image} alt={trophy.name} />
            <h3>{trophy.name}</h3>
            <p className="muted">{trophy.wins}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default History;
