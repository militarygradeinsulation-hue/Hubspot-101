
"use client";

import React, { useState, useEffect, useCallback } from 'react';
import type { StepConfig } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ThumbsUp, ThumbsDown, LinkIcon, Play, Pause } from 'lucide-react';
import { STEPS } from '@/lib/constants'; 
import { stripHtml } from '@/lib/utils';

interface ActiveUseCaseDisplayProps {
  activeStep: StepConfig;
}

const ActiveUseCaseDisplay = ({ activeStep }: ActiveUseCaseDisplayProps) => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [textToSpeak, setTextToSpeak] = useState("");

  useEffect(() => {
    if (activeStep) {
      const content = [
        activeStep.title,
        "Scenario: " + stripHtml(activeStep.scenario),
        "Why it matters: " + stripHtml(activeStep.whyItMatters),
        "Best practice: " + stripHtml(activeStep.bestPractice),
        activeStep.choicesAndOutcomes ? `Positive choice: ${activeStep.choicesAndOutcomes.positive.choice}. Outcome: ${stripHtml(activeStep.choicesAndOutcomes.positive.outcome)}` : '',
        activeStep.choicesAndOutcomes ? `Negative choice: ${activeStep.choicesAndOutcomes.negative.choice}. Outcome: ${stripHtml(activeStep.choicesAndOutcomes.negative.outcome)}` : ''
      ].filter(Boolean).join('\n\n');
      setTextToSpeak(content);
    }
    // Ensure any ongoing speech stops if the active step changes
    return () => {
      if (window.speechSynthesis && window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
      }
      setIsSpeaking(false);
    };
  }, [activeStep]);

  const handleTogglePlayStop = useCallback(() => {
    if (typeof window.speechSynthesis === 'undefined') {
      console.error("Speech synthesis not supported in this browser.");
      return;
    }

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    } else {
      window.speechSynthesis.cancel(); // Stop any other speech
      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = (event) => {
        console.error("Speech synthesis error:", event);
        setIsSpeaking(false);
      };
      window.speechSynthesis.speak(utterance);
    }
  }, [isSpeaking, textToSpeak]);

  useEffect(() => {
    // Cleanup: cancel speech synthesis if component unmounts while speaking
    return () => {
      if (window.speechSynthesis && window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  if (!activeStep) {
    return (
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Content Not Found</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Details for this step could not be loaded. Please select another step.</p>
        </CardContent>
      </Card>
    );
  }

  const IconComponent = activeStep.icon;
  const totalSteps = STEPS.length;

  return (
    <div className="space-y-6">
      <Card className="shadow-lg">
        <CardHeader>
          <div className="flex justify-between items-start">
            <CardTitle className="flex items-center text-2xl font-headline text-primary">
              {IconComponent && <IconComponent className="mr-3 h-7 w-7" />}
              Step {activeStep.stepNumber} of {totalSteps}: {activeStep.title}
            </CardTitle>
            <Button onClick={handleTogglePlayStop} variant="outline" size="sm" className="ml-auto" aria-label={isSpeaking ? "Stop audio" : "Play audio for this step"}>
              {isSpeaking ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              <span className="ml-2">{isSpeaking ? 'Stop' : 'Play Audio'}</span>
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4 text-base">
          <div>
            <h3 className="font-semibold text-lg text-foreground/90 mb-1">Scenario / What it is:</h3>
            <p className="text-muted-foreground" dangerouslySetInnerHTML={{ __html: activeStep.scenario }}></p>
          </div>
          <div>
            <h3 className="font-semibold text-lg text-foreground/90 mb-1">Why It Matters:</h3>
            <p className="text-muted-foreground" dangerouslySetInnerHTML={{ __html: activeStep.whyItMatters }}></p>
          </div>
          <div>
            <h3 className="font-semibold text-lg text-foreground/90 mb-1">Best Practice:</h3>
            <div className="text-muted-foreground prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: activeStep.bestPractice }}></div>
          </div>
          {activeStep.choicesAndOutcomes && (
            <div>
              <h3 className="font-semibold text-lg text-foreground/90 mb-2 mt-3">Choices &amp; Outcomes:</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-3 border rounded-md bg-green-500/10 border-green-500/30">
                  <div className="flex items-center mb-1">
                    <ThumbsUp className="h-5 w-5 text-green-600 mr-2" />
                    <h4 className="font-medium text-green-700">{activeStep.choicesAndOutcomes.positive.choice}</h4>
                  </div>
                  <p className="text-xs text-green-600/90" dangerouslySetInnerHTML={{ __html: activeStep.choicesAndOutcomes.positive.outcome }}></p>
                </div>
                <div className="p-3 border rounded-md bg-red-500/10 border-red-500/30">
                  <div className="flex items-center mb-1">
                    <ThumbsDown className="h-5 w-5 text-red-600 mr-2" />
                    <h4 className="font-medium text-red-700">{activeStep.choicesAndOutcomes.negative.choice}</h4>
                  </div>
                  <p className="text-xs text-red-600/90" dangerouslySetInnerHTML={{ __html: activeStep.choicesAndOutcomes.negative.outcome }}></p>
                </div>
              </div>
            </div>
          )}
        </CardContent>
        {activeStep.externalLink && (
          <CardFooter>
            <Button asChild variant="outline" className="w-full sm:w-auto">
              <a href={activeStep.externalLink.url} target="_blank" rel="noopener noreferrer">
                <LinkIcon className="mr-2 h-4 w-4" />
                {activeStep.externalLink.text}
              </a>
            </Button>
          </CardFooter>
        )}
      </Card>
    </div>
  );
};

export default ActiveUseCaseDisplay;
