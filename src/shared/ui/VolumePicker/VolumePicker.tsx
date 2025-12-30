import type { ProductVolumeOption } from "@/entities";

import { Wrapper, Option } from "./VolumePicker.styled";

type Props = {
  volumes: ProductVolumeOption[];
  selected: number;
  onSelect: (value: number) => void;
};

export function VolumePicker({ volumes, selected, onSelect }: Props) {
  return (
    <Wrapper>
      {volumes.map((v) => (
        <Option key={v.value} $active={v.value === selected} onClick={() => onSelect(v.value)}>
          {v.label ?? `${v.value} мл`}
        </Option>
      ))}
    </Wrapper>
  );
}
