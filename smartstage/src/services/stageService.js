const API_URL = (import.meta.env?.VITE_API_URL || 'http://localhost:3000/stages').replace(/\/$/, '');

export async function getStages() {
  const response = await fetch(API_URL);
  if (!response.ok) throw new Error('Erreur de chargement');
  return response.json();
}

export async function getStageById(id) {
  const response = await fetch(`${API_URL}/${encodeURIComponent(id)}`);
  if (response.status === 404) return null;
  if (!response.ok) throw new Error('Erreur de chargement');
  return response.json();
}
