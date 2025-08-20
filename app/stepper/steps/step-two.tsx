import React, { forwardRef, useImperativeHandle, useState } from "react";
import type { StepRef } from "../step-component";
import { TextField, Typography } from "@mui/material";

interface StepTwoProps {
  title: string;
}

const StepTwo = forwardRef<StepRef, StepTwoProps>(
  (props: StepTwoProps, ref) => {
    const [inputValue, setInputValue] = useState("");

    useImperativeHandle(ref, () => ({
      onNext() {
          return true;
      },
      onPrev() {
        console.log("StepOne: onPrev called");
        return true;
        // Usually nothing to do here for the first step
      },
    }));

    return (
      <div>
        <Typography variant="h2">Step Two</Typography>
        <Typography variant="h3">{props.title}</Typography>
      </div>
    );
  }
);

export default StepTwo;
