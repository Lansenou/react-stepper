import type { ForwardedRef } from "react";

export interface StepRef {
  onNext: () => boolean;
  onPrev: () => boolean;
  ref?: ForwardedRef<StepRef>; 
}
