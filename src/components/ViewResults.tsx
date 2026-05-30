import { useEffect, useState } from 'react';
import type { LeaderboardItem } from './interface.tsx';
import type { ViewResultsProps } from './interface.tsx';

export default function ViewResults({ teamToken }: ViewResultsProps) {
  const [leaderboard, setLeaderboard] = useState<LeaderboardItem[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    // Cambia tu fetch actual por este:
    fetch(`https://hackathon-quiniela.onrender.com/leaderboard/${teamToken}`, {
      headers: {
        'x-team-token': teamToken,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        setLeaderboard(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [teamToken]);

  return (
    <div
      style={{
        background: '#fff',
        padding: '20px',
        borderRadius: '8px',
        border: '1px solid #ddd',
        marginTop: '20px',
      }}
    >
      <h3>📊 Tabla de Clasificación</h3>
      {loading ? (
        <p>Cargando puntajes...</p>
      ) : (
        <table
          style={{
            width: '100%',
            borderCollapse: 'collapse',
            marginTop: '10px',
          }}
        >
          <thead>
            <tr
              style={{ background: '#f4f4f4', borderBottom: '2px solid #ccc' }}
            >
              <th style={{ padding: '10px', textAlign: 'left' }}>Nombre</th>
              <th style={{ padding: '10px', textAlign: 'right' }}>Puntos</th>
            </tr>
          </thead>
          <tbody>
            {leaderboard.length === 0 ? (
              <tr>
                <td
                  colSpan={2}
                  style={{
                    padding: '10px',
                    textAlign: 'center',
                    color: '#777',
                  }}
                >
                  No hay resultados disponibles todavía.
                </td>
              </tr>
            ) : (
              leaderboard.map((user, idx) => (
                <tr key={idx} style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '10px' }}>{user.name}</td>
                  <td
                    style={{
                      padding: '10px',
                      textAlign: 'right',
                      fontWeight: 'bold',
                      color: '#0070f3',
                    }}
                  >
                    {user.points} pts
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}
