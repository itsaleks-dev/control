import type { ProductVolumeOption } from "@/entities";

export type VolumeSelectorListProps = {
  volumes: ProductVolumeOption[];
  selected: number | null;
  onSelect: (value: number) => void;
};
