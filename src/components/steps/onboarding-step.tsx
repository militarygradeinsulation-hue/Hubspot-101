"use client";

import { Button } from '@/components/ui/button';
import InstructionCard from '@/components/instruction-card';
import { useAppContext } from '@/context/app-context';
import { STEPS } from '@/lib/constants';

const OnboardingStep = () => {
  const { setShowWelcome, goToNextStep } = useAppContext();
  const currentStepConfig = STEPS[0];

  const handleStart = () => {
    setShowWelcome(false);
    // goToNextStep will be called by AppLayout/Page after showWelcome is false
  };

  return (
    <div className="flex flex-col items-center justify-center h-full">
      <InstructionCard 
        title={currentStepConfig.title}
        instruction={currentStepConfig.instruction}
        prompt={currentStepConfig.prompt}
      />
      <div className="mt-8 flex gap-4">
        <Button size="lg" onClick={handleStart} className="bg-accent hover:bg-accent/90 text-accent-foreground">
          Yes, let's start!
        </Button>
        <Button size="lg" variant="outline" onClick={() => alert('Maybe later! You can explore the practice pages from the sidebar.')}>
          No, not right now
        </Button>
      </div>
    </div>
  );
};

export default OnboardingStep;
