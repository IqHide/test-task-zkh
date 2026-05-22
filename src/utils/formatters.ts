export function formatDate(dateStr: string | null): string {
  if (!dateStr) return '—';
  const date = new Date(dateStr);
  const d = String(date.getDate()).padStart(2, '0');
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const y = date.getFullYear();
  return `${d}.${m}.${y}`;
}

export function formatAutomatic(value: boolean | null): string {
  if (value === null) return '—';
  return value ? 'да' : 'нет';
}

export function formatValues(values: number[]): string {
  if (!values.length) return '—';
  return values.join(', ');
}

export function getMeterTypeInfo(types: string[]): {
  label: string;
  icon: string;
  color: string;
} {
  const primary = types.find((t) => t !== 'AreaMeter') ?? types[0];
  switch (primary) {
    case 'ColdWaterAreaMeter':
      return { label: 'ХВС', icon: '💧', color: '#2196f3' };
    case 'HotWaterAreaMeter':
      return { label: 'ГВС', icon: '🔥', color: '#f44336' };
    default:
      return { label: primary, icon: '📊', color: '#9e9e9e' };
  }
}
