import { CSSProperties } from "react";

import { SkeletonBlock } from "./Skeleton.styled";

export interface SkeletonProps {
  width?: string | number;
  height?: string | number;
  radius?: string | number;
  style?: CSSProperties;
}

export function Skeleton(props: SkeletonProps) {
  return <SkeletonBlock {...props} />;
}
