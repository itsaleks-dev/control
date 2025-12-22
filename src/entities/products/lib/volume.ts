export const VOLUME_UNITS = {
  ml: "ml",
  g: "g",
  pcs: "шт",
} as const;

export type VolumeUnit = keyof typeof VOLUME_UNITS;

export function generateVolumeLabel(volume: number, unit: VolumeUnit): string {
  return `${volume} ${VOLUME_UNITS[unit]}`;
}
