import type { Route } from "./+types/home";
import { Welcome } from "../welcome/welcome";
import Stepper from "~/stepper/stepper";
import StepOne from "~/stepper/steps/step-one";
import StepTwo from "~/stepper/steps/step-two";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  return (
    <div>
      <Stepper
        steps={[
          <StepOne title="Subtitle" />,
          <StepOne title="Actually 2nd ;)" />,
          <StepTwo title="Wait" />,
        ]}
      />
    </div>
  );
}
