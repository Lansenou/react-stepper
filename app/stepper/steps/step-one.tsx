import React, { forwardRef, useImperativeHandle, useState } from "react";
import type { StepRef } from "../step-component";
import { TextField, Typography } from "@mui/material";

interface StepOneProps {
  title: string;
}

const StepOne = forwardRef<StepRef, StepOneProps>(
  (props: StepOneProps, ref) => {
    const [inputValue, setInputValue] = useState("");

    useImperativeHandle(ref, () => ({
      onNext() {
        console.log("StepOne: onNext called");
        if (inputValue.trim() === "") {
          alert("Please enter something before going to the next step.");
          return false;
        } else {
          console.log("Input is valid:", inputValue);
          return true;
          // You could trigger animations or validations here
        }
      },
      onPrev() {
        console.log("StepOne: onPrev called");
        return true;
        // Usually nothing to do here for the first step
      },
    }));

    return (
      <div>
        <TextField
          value={inputValue}
          onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
            setInputValue(event.target.value);
          }}
        ></TextField>
        <Typography variant="h2">Step One</Typography>
        <Typography variant="h3">{props.title}</Typography>
      </div>
    );
  }
);

export default StepOne;
