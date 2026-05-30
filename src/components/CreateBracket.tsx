import { useState, useEffect } from 'react';

export default function CreateBracket({ teamToken, participantId, onSuccess }) {
  const [matchesByStage, setMatchesByStage] = useState([]);
  const [predictions, setPredictions] = useState({});

  useEffect(() => {
    if (!teamToken) return;
    fetch('https://hackathon-quiniela.onrender.com/matches/bracket', {
      headers: { 'x-team-token': teamToken },
    })
      .then((res) => res.json())
      .then((data) => setMatchesByStage(data.bracket || []));
  }, [teamToken]);

  const handleSelectWinner = (matchId, team) => {
    setPredictions((prev) => ({
      ...prev,
      [matchId]: team, // Guardamos el objeto equipo completo, no solo el ID
    }));
  };

  // Función auxiliar para obtener el equipo ganador de una fase previa
  const getPredictedTeam = (matchId, originalTeam) => {
    return predictions[matchId] || originalTeam?.id;
  };

  const handleSubmit = () => {
    const payload = { idParticipant: participantId, predictions };
    fetch('https://hackathon-quiniela.onrender.com/quiniela', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-team-token': teamToken,
      },
      body: JSON.stringify(payload),
    }).then((res) => {
      if (res.ok) {
        alert('¡Quiniela enviada!');
        onSuccess();
      } else {
        alert(
          'Error al enviar. Verifica tu conexión o si ya enviaste tu quiniela.'
        );
      }
    });
  };

  return (
    <div>
      <h3>📊 Selecciona tus ganadores</h3>
      <table>
        <tbody>
          {matchesByStage.map((fase) => (
            <div key={fase.stage}>
              <h4>{fase.stage.toUpperCase()}</h4>
              {fase.matches?.map((match) => {
                // Lógica de cascada: Si el partido no es "octavos", los equipos dependen de predicciones previas
                const home = match.homeTeam || predictions[match.prevMatchHome];
                const away = match.awayTeam || predictions[match.prevMatchAway];

                return (
                  <tr key={match.idMatch}>
                    <td>
                      {home?.name || 'TBD'} vs {away?.name || 'TBD'}
                    </td>
                    <td>
                      {home && away ? (
                        <div>
                          <button
                            onClick={() =>
                              handleSelectWinner(match.idMatch, home)
                            }
                          >
                            {home.name}
                          </button>
                          <button
                            onClick={() =>
                              handleSelectWinner(match.idMatch, away)
                            }
                          >
                            {away.name}
                          </button>
                        </div>
                      ) : (
                        <span>Esperando fase anterior...</span>
                      )}
                    </td>
                  </tr>
                );
                return (
                  <tr key={match.idMatch}>
                    <td>
                      {home?.name || 'TBD'} vs {away?.name || 'TBD'}
                    </td>
                    <td>
                      {match.status === 'pending' && home && away ? (
                        <div>
                          <button
                            onClick={() =>
                              handleSelectWinner(match.idMatch, home.id)
                            }
                          >
                            {home.name}
                          </button>
                          <button
                            onClick={() =>
                              handleSelectWinner(match.idMatch, away.id)
                            }
                          >
                            {away.name}
                          </button>
                        </div>
                      ) : (
                        <span>
                          {match.status === 'pending'
                            ? 'Esperando fase anterior...'
                            : 'Finalizado'}
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </div>
          ))}
        </tbody>
      </table>
      <button onClick={handleSubmit}>Enviar Quiniela</button>
    </div>
  );
}
