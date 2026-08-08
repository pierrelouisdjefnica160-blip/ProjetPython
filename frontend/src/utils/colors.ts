export interface ColorOption {
  name: string;
  hex: string;
}

export const NAMED_COLORS: ColorOption[] = [
  { name: 'Bleu', hex: '#3b82f6' },
  { name: 'Vert', hex: '#10b981' },
  { name: 'Rouge', hex: '#ef4444' },
  { name: 'Orange', hex: '#f59e0b' },
  { name: 'Violet', hex: '#8b5cf6' },
  { name: 'Rose', hex: '#ec4899' },
  { name: 'Indigo', hex: '#6366f1' },
  { name: 'Turquoise', hex: '#14b8a6' },
  { name: 'Lime', hex: '#84cc16' },
  { name: 'Gris', hex: '#64748b' },
  { name: 'Jaune', hex: '#eab308' },
  { name: 'Cyan', hex: '#06b6d4' },
];

/**
 * Returns the HEX color code for a given color name or hex string.
 * Fallback to #3b82f6 (Bleu) if not recognized.
 */
export function getColorHex(colorStr?: string): string {
  if (!colorStr) return '#3b82f6';
  if (colorStr.startsWith('#')) return colorStr;
  
  const found = NAMED_COLORS.find(
    (c) => c.name.toLowerCase() === colorStr.toLowerCase()
  );
  return found ? found.hex : '#3b82f6';
}

/**
 * Returns the human readable color name (e.g. "Bleu") for a given hex code or name string.
 */
export function getColorName(colorStr?: string): string {
  if (!colorStr) return 'Bleu';
  if (!colorStr.startsWith('#')) {
    // Capitalize first letter if it's a name
    return colorStr.charAt(0).toUpperCase() + colorStr.slice(1);
  }
  
  const found = NAMED_COLORS.find(
    (c) => c.hex.toLowerCase() === colorStr.toLowerCase()
  );
  return found ? found.name : colorStr;
}
