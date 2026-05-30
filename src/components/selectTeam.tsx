import React from 'react';

interface SelectTeamProps {
  selectedTeam: string;
  onSelectTeam: (team: string) => void;
}

const TEAMS_LIST = [
  'Real Madrid',
  'Barcelona',
  'Manchester City',
  'Bayern Munich',
  'PSG',
  'Liverpool',
];

export default function SelectTeam({
  selectedTeam,
  onSelectTeam,
}: SelectTeamProps) {
  return (
    <div style={{ marginBottom: '15px' }}>
      <label
        style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}
      >
        Selecciona tu Equipo Favorito:
      </label>
      <select
        value={selectedTeam}
        onChange={(e) => onSelectTeam(e.target.value)}
        style={{
          width: '100%',
          padding: '10px',
          borderRadius: '4px',
          border: '1px solid #ccc',
          fontSize: '16px',
        }}
      >
        <option value="">-- Elige un equipo --</option>
        {TEAMS_LIST.map((team) => (
          <option key={team} value={team}>
            {team}
          </option>
        ))}
      </select>
    </div>
  );
}
