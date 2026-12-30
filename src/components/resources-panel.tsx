
"use client";

import React, { useState, useCallback, useEffect } from 'react';
import { ScrollArea } from "@/components/ui/scroll-area";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { RESOURCE_PANEL_LINKS } from "@/lib/constants";
import type { ResourceLink } from '@/lib/types';
import { BookMarked, Link as LinkIconLucide, Play, Pause } from "lucide-react";

interface ResourceItemAudioPlayerProps {
  item: ResourceLink;
}

const ResourceItemAudioPlayer: React.FC<ResourceItemAudioPlayerProps> = ({ item }) => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const textToSpeak = item.title;

  const handleTogglePlayStop = useCallback((event: React.SyntheticEvent) => {
    event.stopPropagation(); // Prevent accordion from toggling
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
    <div
      role="button"
      tabIndex={0}
      onClick={handleTogglePlayStop}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleTogglePlayStop(e);
        }
      }}
      className="inline-flex items-center justify-center rounded-md h-7 w-7 p-0 text-muted-foreground hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 cursor-pointer"
      aria-label={isSpeaking ? `Stop audio for ${item.title}` : `Play audio for ${item.title}`}
    >
      {isSpeaking ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
    </div>
  );
};


const ResourcesPanel = () => {
  return (
    <div className="w-full h-full flex flex-col border-l bg-background shadow-sm p-4">
      <h2 className="text-lg font-semibold mb-2 font-headline text-primary flex items-center">
        <BookMarked className="w-5 h-5 mr-2" />
        Helpful Resources
      </h2>
      <ScrollArea className="flex-1 -mx-2">
        <Accordion type="single" collapsible className="w-full px-2">
          {RESOURCE_PANEL_LINKS.map((item) => (
            <AccordionItem value={item.title} key={item.title} className="border-b border-border last:border-b-0">
              <AccordionTrigger className="text-sm font-medium text-foreground hover:no-underline hover:text-primary py-2.5 text-left [&[data-state=open]>svg]:text-primary group">
                <div className="flex items-center justify-between w-full">
                  <span>{item.title}</span>
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity mr-2">
                     <ResourceItemAudioPlayer item={item} />
                  </div>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pt-1 pb-2.5">
                <a
                  href={item.displayLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-primary hover:underline flex items-center gap-1.5"
                >
                  <LinkIconLucide className="w-3.5 h-3.5" />
                  View Article
                </a>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </ScrollArea>
    </div>
  );
};

export default ResourcesPanel;
