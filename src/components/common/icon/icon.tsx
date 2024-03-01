import { IconProps } from "./types";

export const Icon = ({ className, viewBox, children, fill }: IconProps) => (
  <svg viewBox={viewBox || "0 0 24 24"} fill={fill} className={className}>
    {children}
  </svg>
);
