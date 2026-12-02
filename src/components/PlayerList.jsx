
import players from "../Data/players";
import Player from "./Player";

export default function PlayersList() {

  return (
    <section className="squad-section" id="squad">

      <div className="section-heading">
        <span>THE ROYAL SQUAD</span>
        <h2>MEET THE GALÁCTICOS</h2>
        <p>Legends are made in white.</p>
      </div>

      <div className="players-grid">

        {players.map((player) => (

          <Player
            key={player.id}
            name={player.name}
            team={player.team}
            nationality={player.nationality}
            jerseyNumber={player.jerseyNumber}
            age={player.age}
            image={player.image}
            position={player.position}
            rating={player.rating}
          />

        ))}

      </div>

    </section>
  );
}
