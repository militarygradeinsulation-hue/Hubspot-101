
"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { GLOSSARY_TERMS } from "@/lib/constants";
import type { GlossaryTerm } from "@/lib/types";
import { HelpCircle, LinkIcon, X, Play, Pause } from "lucide-react";

const DefinitionPanel = () => {
  const [selectedTerm, setSelectedTerm] = useState<GlossaryTerm | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [textToSpeak, setTextToSpeak] = useState("");

  const handleTermClick = (term: GlossaryTerm) => {
    setSelectedTerm(term);
    setTextToSpeak(`${term.term}. ${term.definition}`);
    setIsModalOpen(true);
  };

  const handleModalOpenChange = (open: boolean) => {
    setIsModalOpen(open);
    if (!open) {
      if (window.speechSynthesis && window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
      }
      setIsSpeaking(false);
      setSelectedTerm(null); // Clear selected term when modal closes
    }
  };
  
  const handleTogglePlayStop = useCallback(() => {
    if (typeof window.speechSynthesis === 'undefined') return;
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    } else {
      if (!selectedTerm) return;
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
    }
  }, [isSpeaking, selectedTerm, textToSpeak]);

  // Cleanup speech when dialog closes or selected term changes
  useEffect(() => {
    return () => {
      if (window.speechSynthesis && window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
      }
      setIsSpeaking(false);
    };
  }, [isModalOpen, selectedTerm]);


  return (
    <>
      <div className="w-full h-full flex flex-col border-l bg-background shadow-sm p-4">
        <h2 className="text-lg font-semibold mb-4 font-headline text-primary flex items-center">
          <HelpCircle className="w-5 h-5 mr-2" />
          Glossary
        </h2>
        <ScrollArea className="flex-1">
          <ul className="space-y-1">
            {GLOSSARY_TERMS.map((item) => (
              <li key={item.term}>
                <Button
                  variant="ghost"
                  className="w-full justify-start text-sm font-medium text-foreground hover:text-primary hover:bg-muted/50 py-1.5 px-2 h-auto"
                  onClick={() => handleTermClick(item)}
                >
                  <HelpCircle className="w-4 h-4 mr-2 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />
                  <span className="flex-1 text-left">{item.term}</span>
                </Button>
              </li>
            ))}
          </ul>
        </ScrollArea>
      </div>

      {selectedTerm && (
        <Dialog open={isModalOpen} onOpenChange={handleModalOpenChange}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="text-xl font-headline text-primary flex items-center">
                <HelpCircle className="w-5 h-5 mr-2" />
                {selectedTerm.term}
              </DialogTitle>
                <Button 
                  onClick={handleTogglePlayStop} 
                  variant="ghost" 
                  size="sm" 
                  className="absolute top-4 right-14"  // Position next to close button
                  aria-label={isSpeaking ? `Stop audio for ${selectedTerm.term}` : `Play audio for ${selectedTerm.term}`}
                >
                  {isSpeaking ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                </Button>
            </DialogHeader>
            <DialogDescription className="mt-2 text-base text-foreground">
              {selectedTerm.definition}
            </DialogDescription>
            {selectedTerm.hubspotLink && (
              <div className="mt-4">
                <Button asChild variant="outline" className="w-full">
                  <a href={selectedTerm.hubspotLink} target="_blank" rel="noopener noreferrer">
                    <LinkIcon className="mr-2 h-4 w-4" />
                    View HubSpot Article
                  </a>
                </Button>
              </div>
            )}
            <DialogFooter className="sm:justify-start mt-6">
              <DialogClose asChild>
                <Button type="button" variant="secondary">
                  <X className="mr-2 h-4 w-4" /> Close
                </Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
};

export default DefinitionPanel;
