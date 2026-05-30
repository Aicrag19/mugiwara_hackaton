const BASE_URL = 'https://hackathon-quiniela.onrender.com';

interface FetchOptions extends RequestInit {
  body?: any;
}

export const apiRequest = async (
  endpoint: string,
  options: FetchOptions = {},
  teamToken: string = 'team_mugiwara'
) => {
  const url = `${BASE_URL}${endpoint}`;

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'x-team-token': teamToken,
  };

  const config: RequestInit = {
    ...options,
    headers: {
      ...headers,
      ...options.headers,
    },
  };

  if (options.body && typeof options.body === 'object') {
    config.body = JSON.stringify(options.body);
  }

  try {
    const response = await fetch(url, config);

    if (!response.ok) {
      throw new Error(`Error en el servidor: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error(`Error en petición a ${endpoint}:`, error);
    throw error;
  }
};
