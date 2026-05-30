import { useState, useEffect } from 'react';
import './App.css';
import CreateBracket from './components/CreateBracket';
import ViewResults from './components/ViewResults';

const BASE_URL = 'https://hackathon-quiniela.onrender.com';

interface AccountParticipante {
  idParticipant: string;
  name: string;
  quinielaSubmitted: boolean;
  image_url?: string; // Requisito: imagen del participante
}

function App() {
  const [teamToken] = useState('TEAM-MUWIGARA');
  const [participants, setParticipants] = useState<AccountParticipante[]>([]);
  const [selectedParticipant, setSelectedParticipant] =
    useState<AccountParticipante | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Estados para el formulario de registro
  const [newName, setNewName] = useState('');
  const [newImageUrl, setNewImageUrl] = useState('');
  const [formError, setFormError] = useState('');

  // --- CARGAR PARTICIPANTES (GET) ---
  useEffect(() => {
    setLoading(true);
    fetch(`${BASE_URL}/participants`, {
      headers: { 'x-team-token': teamToken },
    })
      .then((res) => res.json())
      .then((data) => {
        setParticipants(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => {
        setError('Error al cargar participantes.');
        setLoading(false);
      });
  }, [teamToken]);

  // --- REGISTRAR MIEMBRO CON IMAGEN (POST) ---
  const handleAddParticipant = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;

    fetch(`${BASE_URL}/participants`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-team-token': teamToken,
      },
      body: JSON.stringify({
        name: newName.trim(),
        image_url: newImageUrl.trim(), // Requisito: envío de URL de imagen
      }),
    })
      .then((res) => {
        if (!res.ok) throw new Error('Error al registrar');
        return res.json();
      })
      .then((newParticipant) => {
        setNewName('');
        setNewImageUrl('');
        setParticipants((prev) => [...prev, newParticipant]);
      })
      .catch(() => setFormError('No se pudo agregar al miembro.'));
  };

  return (
    <div
      className="app-container"
      style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}
    >
      <h1>🏆 Quiniela de Amigos</h1>

      <section
        style={{
          border: '1px solid #ccc',
          padding: '20px',
          borderRadius: '8px',
          marginBottom: '20px',
        }}
      >
        <h3>➕ Registrar nuevo miembro</h3>
        <form
          onSubmit={handleAddParticipant}
          style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}
        >
          <input
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Nombre"
            style={{ padding: '8px' }}
          />
          <input
            value={newImageUrl}
            onChange={(e) => setNewImageUrl(e.target.value)}
            placeholder="URL de imagen (jpg/png)"
            style={{ padding: '8px' }}
          />
          <button type="submit">Agregar Participante</button>
        </form>
        {formError && <p style={{ color: 'red' }}>⚠️ {formError}</p>}
      </section>

      <section>
        <h3>👥 Miembros de {teamToken}</h3>
        <ul>
          {participants.map((person) => (
            <li
              key={person.idParticipant}
              style={{
                marginBottom: '10px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
              }}
            >
              {person.image_url && (
                <img
                  src={person.image_url}
                  alt="avatar"
                  style={{ width: '30px', height: '30px', borderRadius: '50%' }}
                />
              )}
              {person.name} -{' '}
              {person.quinielaSubmitted ? '✅ Enviada' : '⏳ Pendiente'}
              {!person.quinielaSubmitted && (
                <button onClick={() => setSelectedParticipant(person)}>
                  Jugar
                </button>
              )}
            </li>
          ))}
        </ul>
      </section>

      {selectedParticipant && (
        <CreateBracket
          teamToken={teamToken}
          participantId={selectedParticipant.idParticipant}
          onSuccess={() => setSelectedParticipant(null)}
        />
      )}

      <ViewResults teamToken={teamToken} />
    </div>
  );
}

export default App;
