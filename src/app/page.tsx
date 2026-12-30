
"use client";

import Link from 'next/link';
import AppLayout from '@/components/layout/app-layout';
import { useAppContext } from '@/context/app-context';
import { STEPS, APP_TITLE } from '@/lib/constants'; 
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PartyPopper } from 'lucide-react';
import ActiveUseCaseDisplay from '@/components/active-use-case-display'; 

export default function HomePage() {
  const { currentStepIndex, showWelcome, setShowWelcome, setCurrentStepIndex, activeStep } = useAppContext();

  // Welcome Screen: This is a distinct state before the main tutorial view.
  // It uses activeStep (which is STEPS[0] initially) for its title and prompt.
  if (showWelcome && currentStepIndex === 0 && activeStep) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-primary/20 via-background to-background p-4">
        <Card className="w-full max-w-lg text-center shadow-xl">
          <CardHeader>
            <CardTitle className="text-3xl font-headline text-primary">{activeStep.title}</CardTitle>
            <CardDescription className="text-md text-muted-foreground">{activeStep.prompt}</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="mb-6 text-lg">Ready to learn about "{activeStep.title}" in the {APP_TITLE}?</p>
            <Button size="lg" onClick={() => setShowWelcome(false)} className="bg-accent hover:bg-accent/90 text-accent-foreground">
              Let's Get Started!
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }
  
  // Main Tutorial View: Displayed when showWelcome is false.
  // This is where the "single dynamic content group" pattern is implemented.
  return (
    <AppLayout>
      {/* This is the grpContent / StepDetails group, driven by activeStep */}
      {/* Using activeStep.id as key ensures component re-renders when step changes */}
      {activeStep ? (
        <ActiveUseCaseDisplay key={activeStep.id} activeStep={activeStep} />
      ) : (
        // Fallback if activeStep is not available (e.g., STEPS is empty or index is out of bounds)
        // This ensures the "StepDetails" group concept: it's visible when selectedStep (activeStep) is not empty.
        <div className="text-center py-10">
          <h2 className="text-xl font-semibold">Step Content Not Found</h2>
          <p className="text-muted-foreground">The content for this step is not yet available. Please select a step from the sidebar or visit the <Link href="/use-cases" className="text-primary hover:underline">Use-Case Library</Link>.</p>
        </div>
      )}

      {/* Tutorial Completion Card - displayed after the main content, if applicable */}
      {/* This card is conditionally rendered and does not violate the "single dynamic group" for the step content itself. */}
      {currentStepIndex === STEPS.length - 1 && !showWelcome && activeStep && (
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
