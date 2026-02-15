import React from 'react';
import WikiImage from '../components/WikiImage';

const players = [
  {
    name: 'Thibaut Courtois',
    wikiTitle: 'Thibaut Courtois',
    position: 'Goalkeeper',
    number: 1,
    details: 'World-class reflexes and a proven match-winner in finals.',
  },
  {
    name: 'Trent Alexander-Arnold',
    wikiTitle: 'Trent Alexander-Arnold',
    position: 'Defender',
    number: 12,
    details: 'Elite passing, vision, and set-piece delivery from right-back.',
  },
  {
    name: 'Eder Militao',
    wikiTitle: 'Eder Militao',
    position: 'Defender',
    number: 3,
    details: 'Athletic center-back with exceptional recovery pace and strength.',
  },
  {
    name: 'Antonio Rudiger',
    wikiTitle: 'Antonio Rudiger',
    position: 'Defender',
    number: 22,
    details: 'Aggressive defender with strong aerial dominance and dueling strength.',
  },
  {
    name: 'Ferland Mendy',
    wikiTitle: 'Ferland Mendy',
    position: 'Defender',
    number: 23,
    details: 'Fast and reliable left-back with solid defensive recovery.',
  },
  {
    name: 'Federico Valverde',
    wikiTitle: 'Federico Valverde',
    position: 'Midfielder',
    number: 8,
    details: 'Long-range shooting, defensive work rate, and tactical flexibility.',
  },
  {
    name: 'Aurelien Tchouameni',
    wikiTitle: 'Aurelien Tchouameni',
    position: 'Midfielder',
    number: 14,
    details: 'Dominant defensive midfielder with excellent passing range and interceptions.',
  },
  {
    name: 'Eduardo Camavinga',
    wikiTitle: 'Eduardo Camavinga',
    position: 'Midfielder',
    number: 6,
    details: 'Dynamic and versatile with high energy, ball-winning ability, and technique.',
  },
  {
    name: 'Jude Bellingham',
    wikiTitle: 'Jude Bellingham',
    position: 'Midfielder',
    number: 5,
    details: 'Box-to-box quality, leadership, and late runs into the box.',
  },
  {
    name: 'Vinicius Junior',
    wikiTitle: 'Vinicius Junior',
    position: 'Winger',
    number: 7,
    details: 'One-on-one specialist with elite acceleration and creativity on the left wing.',
  },
  {
    name: 'Kylian Mbappe',
    wikiTitle: 'Kylian Mbappe',
    position: 'Forward',
    number: 10,
    details: 'Explosive pace, high pressing, and clinical finishing in big matches.',
  },
  {
    name: 'Rodrygo',
    wikiTitle: 'Rodrygo',
    position: 'Winger',
    number: 11,
    details: 'Technical dribbling, composure, and ability to score crucial goals.',
  }
];

function Players() {
  return (
    <section className="page">
      <p className="eyebrow">Squad</p>
      <h2>Key Real Madrid Players</h2>

      <div className="player-grid">
        {players.map((player) => (
          <article className="card player-card" key={player.name}>
            <WikiImage title={player.wikiTitle} alt={player.name} className="media-image" />
            <h3>{player.name}</h3>
            <p className="muted">
              #{player.number} | {player.position}
            </p>
            <p>{player.details}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Players;
