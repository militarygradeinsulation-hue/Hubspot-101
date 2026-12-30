"use client";

import { Button } from '@/components/ui/button';
import { STEPS } from '@/lib/constants';
import { useAppContext } from '@/context/app-context';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const AppFooter = () => {
  const { currentStepIndex, goToPreviousStep, goToNextStep, isFirstStep, isLastStep, showWelcome } = useAppContext();

  if (showWelcome) {
    return null; // Don't show footer on welcome screen
  }

  return (
    <footer className="sticky bottom-0 z-40 w-full border-t bg-card p-4 shadow-sm">
      <div className="container mx-auto flex items-center justify-between">
        <Button 
          variant="outline" 
          onClick={goToPreviousStep} 
          disabled={isFirstStep}
          aria-label="Previous Step"
        >
          <ChevronLeft className="mr-2 h-4 w-4" />
          Previous
        </Button>
        <span className="text-sm text-muted-foreground">
          Step {currentStepIndex + 1} of {STEPS.length}
        </span>
        <Button 
          onClick={goToNextStep} 
          disabled={isLastStep}
          aria-label="Next Step"
        >
          Next
          <ChevronRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </footer>
  );
};

export default AppFooter;
