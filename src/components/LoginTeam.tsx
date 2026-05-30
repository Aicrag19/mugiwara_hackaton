import { useState } from 'react';

interface LoginTeamProps {
  onLogin: (token: string) => void;
}

export default function LoginTeam({ onLogin }: LoginTeamProps) {
  const [inputToken, setInputToken] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputToken.trim()) {
      onLogin(inputToken.trim());
    }
  };

  return (
    <div
      style={{
        textAlign: 'center',
        padding: '40px 20px',
        background: '#fff',
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      }}
    >
      <h2>🔑 Ingresar al Grupo de la Hackathon</h2>
      <form
        onSubmit={handleSubmit}
        style={{
          marginTop: '20px',
          display: 'flex',
          justifyContent: 'center',
          gap: '10px',
        }}
      >
        <input
          type="text"
          placeholder="Ej: team_mugiwara"
          value={inputToken}
          onChange={(e) => setInputToken(e.target.value)}
          style={{
            padding: '10px',
            fontSize: '16px',
            borderRadius: '4px',
            border: '1px solid #ccc',
            width: '250px',
          }}
        />
        <button
          type="submit"
          style={{
            padding: '10px 20px',
            background: '#0070f3',
            color: '#fff',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontWeight: 'bold',
          }}
        >
          Ingresar
        </button>
      </form>
    </div>
  );
}
