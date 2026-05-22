import type { Area, Meter, PaginatedResponse } from '../types/api';

const BASE_URL = '/api';

export async function fetchMeters(offset: number): Promise<PaginatedResponse<Meter>> {
  const res = await fetch(
    `${BASE_URL}/meters/?limit=20&offset=${offset}`
  );
  if (!res.ok) throw new Error('Failed to fetch meters');
  return res.json();
}

export async function fetchAreas(ids: string[]): Promise<PaginatedResponse<Area>> {
  const params = new URLSearchParams();
  ids.forEach((id) => params.append('id__in', id));
  const res = await fetch(`${BASE_URL}/areas/?${params.toString()}`);
  if (!res.ok) throw new Error('Failed to fetch areas');
  return res.json();
}

export async function deleteMeter(id: string): Promise<void> {
  const res = await fetch(`${BASE_URL}/meters/${id}/`, {
    method: 'DELETE',
  });
  if (!res.ok) throw new Error('Failed to delete meter');
}
