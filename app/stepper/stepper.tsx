import {
  cloneElement,
  createRef,
  useRef,
  useState,
  type ReactElement,
} from "react";
import { type StepRef } from "./step-component";
import { Button } from "@mui/material";

interface StepProps {
  steps: ReactElement<StepRef>[];
}

export default function Stepper(props: StepProps) {
  const { steps } = props;

  const [currentStep, setCurrentStep] = useState(0);
  const stepRefs = useRef<React.RefObject<StepRef | null>[]>([]);

  if (stepRefs.current.length !== steps.length) {
    stepRefs.current = steps.map(() => createRef<StepRef>());
  }

  const goNext = () => {
    console.log(stepRefs.current[currentStep].current);
    const next = stepRefs.current[currentStep].current?.onNext();
    if (currentStep < steps.length - 1 && next) setCurrentStep((s) => s + 1);
  };

  const goPrev = () => {
    console.log(stepRefs.current[currentStep].current);
    const prev = stepRefs.current[currentStep].current?.onPrev();
    if (currentStep > 0 && prev) setCurrentStep((s) => s - 1);
  };

  const currentStepElement = cloneElement(steps[currentStep], {
    ref: stepRefs.current[currentStep],
    key: currentStep
  });

  return (
    <div>
      {currentStepElement}
      <Button variant="contained" onClick={goPrev} disabled={currentStep === 0}>
        Prev
      </Button>
      <Button
        variant="contained"
        onClick={goNext}
        disabled={currentStep === steps.length - 1}
      >
        Next
      </Button>
    </div>
  );
}
