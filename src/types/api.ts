export type MeterType = 'ColdWaterAreaMeter' | 'HotWaterAreaMeter';

export interface Meter {
  id: string;
  _type: string[];
  area: { id: string };
  is_automatic: boolean | null;
  description: string | null;
  installation_date: string | null;
  initial_values: number[];
  serial_number: string;
  brand_name: string | null;
  model_name: string | null;
  communication: string;
}

export interface House {
  id: string;
  address: string;
}

export interface Area {
  id: string;
  number: number;
  str_number: string;
  str_number_full: string;
  house: House;
}

export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}