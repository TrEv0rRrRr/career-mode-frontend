export const ACCENT_COLOR_STORAGE_KEY = 'career-mode-accent-color';

export const ACCENT_COLORS = [
  { name: 'Green', value: '#059669' },
  { name: 'Blue', value: '#2563EB' },
  { name: 'Red', value: '#DC2626' },
  { name: 'Violet', value: '#7C3AED' },
] as const;

export const normalizeHexColor = (value: string): string | null => {
  const match = value.trim().match(/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (!match) return null;

  const hex = match[1];
  const expanded =
    hex.length === 3
      ? hex
          .split('')
          .map((digit) => `${digit}${digit}`)
          .join('')
      : hex;

  return `#${expanded.toUpperCase()}`;
};

export const getStoredAccentColor = (): string | null => {
  const storedColor = localStorage.getItem(ACCENT_COLOR_STORAGE_KEY);
  return storedColor ? normalizeHexColor(storedColor) : null;
};

export const applyAccentColor = (color: string) => {
  const channels = color
    .slice(1)
    .match(/.{2}/g)
    ?.map((channel) => Number.parseInt(channel, 16));

  if (!channels || channels.length !== 3) return;

  const luminance = channels
    .map((channel) => {
      const normalized = channel / 255;
      return normalized <= 0.04045
        ? normalized / 12.92
        : ((normalized + 0.055) / 1.055) ** 2.4;
    })
    .reduce(
      (total, channel, index) =>
        total + channel * [0.2126, 0.7152, 0.0722][index],
      0,
    );

  document.documentElement.style.setProperty('--primary', color);
  document.documentElement.style.setProperty(
    '--primary-foreground',
    luminance > 0.179 ? '#111815' : '#FFFFFF',
  );
};

export const saveAccentColor = (color: string) => {
  localStorage.setItem(ACCENT_COLOR_STORAGE_KEY, color);
  applyAccentColor(color);
};
