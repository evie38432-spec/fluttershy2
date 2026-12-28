export const themePresets = [
  { hex: '#FAF8F6', label: 'Editorial Paper', pro: false },
  { hex: '#121110', label: 'Midnight Ink', pro: false },
  { hex: '#231216', label: 'Cherry Cola', pro: true },
  { hex: '#ECEEF8', label: 'Periwinkle Fog', pro: true },
  { hex: '#EEF3EA', label: 'Matcha Milk', pro: true },
  { hex: '#F9ECEF', label: 'Ballet Slipper', pro: true },
] as const;
export const textures = ['plain', 'grid', 'dots', 'lined', 'floral'] as const;
export type Texture = (typeof textures)[number];
