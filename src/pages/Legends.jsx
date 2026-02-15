import React from 'react';
import WikiImage from '../components/WikiImage';

const legends = [
  {
    name: 'Alfredo Di Stefano',
    wikiTitle: 'Alfredo Di Stefano',
    role: 'Forward',
    summary: 'He set the competitive DNA of Real Madrid in the first golden era.',
  },
  {
    name: 'Ferenc Puskas',
    wikiTitle: 'Ferenc Puskas',
    role: 'Forward',
    summary: 'A goal machine and one of the deadliest finishers in football history.',
  },
  {
    name: 'Raul Gonzalez',
    wikiTitle: 'Raul (footballer)',
    role: 'Forward',
    summary: 'A symbol of loyalty and leadership during a major transition period.',
  },
  {
    name: 'Iker Casillas',
    wikiTitle: 'Iker Casillas',
    role: 'Goalkeeper',
    summary: 'Captain and shot-stopping icon in multiple trophy-winning generations.',
  },
  {
    name: 'Zinedine Zidane',
    wikiTitle: 'Zinedine Zidane',
    role: 'Midfielder / Coach',
    summary: 'Elegant playmaker and later a historic coach in Europe.',
  },
  {
    name: 'Sergio Ramos',
    wikiTitle: 'Sergio Ramos',
    role: 'Defender',
    summary: 'A decisive leader known for big-match mentality and important goals.',
  },
  {
    name: 'Luka Modric',
    wikiTitle: 'Luka Modric',
    role: 'Midfielder',
    summary: 'Ballon dOr winner and central brain of Real Madrid midfield control.',
  },
  {
    name: 'Cristiano Ronaldo',
    wikiTitle: 'Cristiano Ronaldo',
    role: 'Forward',
    summary: 'All-time top scorer and the face of one of the club greatest eras.',
  },
];

function Legends() {
  return (
    <section className="page">
      <p className="eyebrow">Legends</p>
      <h2>8 Real Madrid Legends</h2>
      <p className="lead">Legend photos are fetched from internet sources and no local assets are used.</p>

      <div className="legend-grid">
        {legends.map((legend) => (
          <article className="card legend-card" key={legend.name}>
            <WikiImage title={legend.wikiTitle} alt={legend.name} className="media-image" />
            <h3>{legend.name}</h3>
            <p className="muted">{legend.role}</p>
            <p>{legend.summary}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Legends;
