"use client";

import AppLayout from '@/components/layout/app-layout';
import { useAppContext } from '@/context/app-context';
import { STEPS } from '@/lib/constants';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PartyPopper } from 'lucide-react';
import ActiveUseCaseDisplay from '@/components/active-use-case-display'; // Import the new component

// Map all tutorial steps to the ActiveUseCaseDisplay component
const stepComponents = STEPS.map(() => ActiveUseCaseDisplay);

export default function HomePage() {
  const { currentStepIndex, showWelcome, setShowWelcome, setCurrentStepIndex, activeStep } = useAppContext();

  if (showWelcome && currentStepIndex === 0) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-primary/20 via-background to-background p-4">
        <Card className="w-full max-w-lg text-center shadow-xl">
          <CardHeader>
            <CardTitle className="text-3xl font-headline text-primary">{activeStep.title}</CardTitle>
            <CardDescription className="text-md text-muted-foreground">{activeStep.instruction}</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="mb-6 text-lg">{activeStep.prompt}</p>
            <Button size="lg" onClick={() => setShowWelcome(false)} className="bg-accent hover:bg-accent/90 text-accent-foreground">
              Let's Get Started!
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }
  
  // The component to render for the current step, now always ActiveUseCaseDisplay
  const CurrentStepComponent = stepComponents[currentStepIndex];

  return (
    <AppLayout>
      {CurrentStepComponent ? <CurrentStepComponent activeStep={activeStep} /> : 
        <div className="text-center py-10">
          <h2 className="text-xl font-semibold">Step Content Not Found</h2>
          <p className="text-muted-foreground">The content for this step is not yet available.</p>
        </div>
      }
       {currentStepIndex === STEPS.length -1 && !showWelcome && (
         <Card className="mt-8 text-center bg-accent/10 border-accent shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl font-headline text-accent-foreground flex items-center justify-center">
                <PartyPopper className="mr-2 h-8 w-8 text-accent" />
                Tutorial Completed!
              </CardTitle>
              <CardDescription className="text-accent-foreground/80">
                You've successfully gone through all the learning modules. Well done!
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="mb-4">You can now revisit any module or explore the Use-Case Library.</p>
              <Button onClick={() => { setCurrentStepIndex(0); setShowWelcome(true);}} variant="outline" className="border-accent text-accent hover:bg-accent/20">
                Start Over
              </Button>
            </CardContent>
          </Card>
       )}
    </AppLayout>
  );
}