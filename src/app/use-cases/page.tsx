
"use client";

import React, { useEffect, useState, useCallback } from 'react';
import { usePathname } from 'next/navigation';
import AppLayout from '@/components/layout/app-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { STEPS, RESOURCES_CONFIG } from '@/lib/constants';
import type { StepConfig } from '@/lib/types';
import { ThumbsUp, ThumbsDown, LinkIcon as LinkIconLucide, Play, Pause } from 'lucide-react';
import { useAppContext } from '@/context/app-context';
import DefinitionPanel from '@/components/definition-panel';
import ResourcesPanel from '@/components/resources-panel';
import { stripHtml } from '@/lib/utils';

interface UseCaseCardAudioPlayerProps {
  useCase: StepConfig;
}

const UseCaseCardAudioPlayer: React.FC<UseCaseCardAudioPlayerProps> = ({ useCase }) => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [textToSpeak, setTextToSpeak] = useState("");

  useEffect(() => {
    const content = [
      useCase.title,
      "Scenario: " + stripHtml(useCase.scenario),
      "Why it matters: " + stripHtml(useCase.whyItMatters),
      "Best practice: " + stripHtml(useCase.bestPractice),
      useCase.choicesAndOutcomes ? `Positive choice: ${useCase.choicesAndOutcomes.positive.choice}. Outcome: ${stripHtml(useCase.choicesAndOutcomes.positive.outcome)}` : '',
      useCase.choicesAndOutcomes ? `Negative choice: ${useCase.choicesAndOutcomes.negative.choice}. Outcome: ${stripHtml(useCase.choicesAndOutcomes.negative.outcome)}` : ''
    ].filter(Boolean).join('\n\n');
    setTextToSpeak(content);
  }, [useCase]);

  const handleTogglePlayStop = useCallback(() => {
    if (typeof window.speechSynthesis === 'undefined') return;
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    } else {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
    }
  }, [isSpeaking, textToSpeak]);
  
  useEffect(() => {
    return () => {
      if (isSpeaking && window.speechSynthesis && window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
      }
    };
  }, [isSpeaking]);


  return (
    <Button onClick={handleTogglePlayStop} variant="outline" size="sm" className="absolute top-4 right-4" aria-label={isSpeaking ? `Stop audio for ${useCase.title}` : `Play audio for ${useCase.title}`}>
      {isSpeaking ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
      <span className="ml-2 hidden sm:inline">{isSpeaking ? 'Stop' : 'Play Audio'}</span>
    </Button>
  );
};

const UseCasesPage = () => {
  const pageConfig = RESOURCES_CONFIG.find(r => r.id === 'use-cases');
  const { activeStep } = useAppContext();
  const pathname = usePathname();

  useEffect(() => {
    if (pathname === '/use-cases' && activeStep && activeStep.id) {
      const element = document.getElementById(activeStep.id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [activeStep, pathname]);

  return (
    <AppLayout>
      <div className="grid md:grid-cols-[1fr_300px] gap-6 h-[calc(100vh_-_theme(spacing.16)_-_theme(spacing.12))]">
        <div className="space-y-6 overflow-y-auto">
          <Card className="shadow-lg sticky top-0 bg-background z-10">
            <CardHeader>
              <CardTitle className="text-3xl font-headline text-primary flex items-center">
                {pageConfig?.icon && <pageConfig.icon className="mr-3 h-8 w-8" />}
                {pageConfig?.title || "HubSpot Use-Cases"}
              </CardTitle>
              {pageConfig?.description && (
                <CardDescription className="text-lg">
                  {pageConfig.description}
                </CardDescription>
              )}
            </CardHeader>
          </Card>

          <div className="space-y-6 pb-6 pr-2">
            {STEPS.map((useCase: StepConfig) => {
              const IconComponent = useCase.icon;
              return (
                <Card key={useCase.id} id={useCase.id} className="shadow-md relative">
                  <UseCaseCardAudioPlayer useCase={useCase} />
                  <CardHeader>
                    <CardTitle className="text-xl font-headline text-primary flex items-center pr-20"> {/* Added pr-20 for button space */}
                      {IconComponent && <IconComponent className="mr-2 h-5 w-5" />}
                      {useCase.stepNumber}. {useCase.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h3 className="font-semibold text-foreground/90 mb-1">Scenario:</h3>
                      <p className="text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: useCase.scenario }}></p>
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground/90 mb-1">Why It Matters:</h3>
                      <p className="text-sm text-muted-foreground" dangerouslySetInnerHTML={{ __html: useCase.whyItMatters }}></p>
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground/90 mb-1">Best Practice:</h3>
                      <div className="text-sm text-muted-foreground prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: useCase.bestPractice }}></div>
                    </div>
                    {useCase.choicesAndOutcomes && (
                      <div>
                        <h3 className="font-semibold text-foreground/90 mb-2 mt-3">Choices &amp; Outcomes:</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="p-3 border rounded-md bg-green-500/10 border-green-500/30">
                            <div className="flex items-center mb-1">
                              <ThumbsUp className="h-5 w-5 text-green-600 mr-2" />
                              <h4 className="font-medium text-green-700">{useCase.choicesAndOutcomes.positive.choice}</h4>
                            </div>
                            <p className="text-xs text-green-600/90" dangerouslySetInnerHTML={{ __html: useCase.choicesAndOutcomes.positive.outcome }}></p>
                          </div>
                          <div className="p-3 border rounded-md bg-red-500/10 border-red-500/30">
                             <div className="flex items-center mb-1">
                              <ThumbsDown className="h-5 w-5 text-red-600 mr-2" />
                              <h4 className="font-medium text-red-700">{useCase.choicesAndOutcomes.negative.choice}</h4>
                            </div>
                            <p className="text-xs text-red-600/90" dangerouslySetInnerHTML={{ __html: useCase.choicesAndOutcomes.negative.outcome }}></p>
                          </div>
                        </div>
                      </div>
                    )}
                  </CardContent>
                  {useCase.externalLink && (
                    <CardFooter>
                      <Button asChild variant="outline" size="sm">
                        <a href={useCase.externalLink.url} target="_blank" rel="noopener noreferrer">
                          <LinkIconLucide className="mr-2 h-4 w-4" />
                          {useCase.externalLink.text}
                        </a>
                      </Button>
                    </CardFooter>
                  )}
                </Card>
              );
            })}
          </div>
        </div>

        <div className="hidden md:flex flex-col h-full overflow-y-hidden gap-4">
            <div className="flex-grow basis-1/2 min-h-0">
              <DefinitionPanel />
            </div>
            <div className="flex-grow basis-1/2 min-h-0">
              <ResourcesPanel />
            </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default UseCasesPage;
