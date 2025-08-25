import React, { useState } from 'react';
import Stepper from './Stepper';
import { Button } from '@material-ui/core';

interface WizardProps {
  steps: { label: string; component: JSX.Element }[];
  onComplete: () => void;
}

const Wizard: React.FC<WizardProps> = ({ steps, onComplete }) => {
  const [activeStep, setActiveStep] = useState(0);

  const handleNext = () => {
    if (activeStep < steps.length - 1) {
      setActiveStep((prev) => prev + 1);
    } else {
      onComplete();
    }
  };

  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
  };

  return (
    <div>
      <Stepper steps={steps.map(step => step.label)} activeStep={activeStep} />
      <div>{steps[activeStep].component}</div>
      <div>
        <Button disabled={activeStep === 0} onClick={handleBack}>Back</Button>
        <Button onClick={handleNext}>{activeStep === steps.length - 1 ? 'Finish' : 'Next'}</Button>
      </div>
    </div>
  );
};

export default Wizard;
