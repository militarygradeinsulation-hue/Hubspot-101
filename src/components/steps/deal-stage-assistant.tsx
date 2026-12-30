"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Sparkles, Loader2 } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { DEAL_STAGES } from '@/lib/constants';

interface DealStageAssistantProps {
  onSuggestion: (stage: string) => void;
}

const DealStageAssistant = ({ onSuggestion }: DealStageAssistantProps) => {
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [suggestion, setSuggestion] = useState<string | null>(null);

  const getSuggestion = async () => {
    if (!description.trim()) return;
    
    setLoading(true);
    setSuggestion(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.NEXT_PUBLIC_GEMINI_API_KEY! });
      const prompt = `Based on the following deal description, suggest the most appropriate HubSpot deal stage from this list: ${DEAL_STAGES.join(', ')}. 
      Return ONLY the exact stage name from the list.
      
      Deal Description: "${description}"`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
      });

      const result = response.text?.trim() || "";
      // Validate result is in DEAL_STAGES
      const matchedStage = DEAL_STAGES.find(s => s.toLowerCase() === result.toLowerCase()) || result;
      setSuggestion(matchedStage);
    } catch (error) {
      console.error("Error getting AI suggestion:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="border-accent bg-accent/5 shadow-md">
      <CardHeader>
        <CardTitle className="text-xl font-headline flex items-center text-accent-foreground">
          <Sparkles className="mr-2 h-5 w-5 text-accent" />
          AI Stage Assistant
        </CardTitle>
        <CardDescription>
          Describe the status of your deal, and AI will suggest a stage.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Input 
            placeholder="e.g. Just sent a proposal..." 
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            disabled={loading}
            onKeyDown={(e) => {
                if (e.key === 'Enter') getSuggestion();
            }}
          />
        </div>
        <Button 
          onClick={getSuggestion} 
          disabled={loading || !description.trim()} 
          className="w-full bg-accent hover:bg-accent/90 text-accent-foreground border-none"
        >
          {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
          Get AI Suggestion
        </Button>

        {suggestion && (
          <div className="p-4 bg-background border rounded-lg animate-in fade-in slide-in-from-top-1 border-accent/20">
            <p className="text-sm font-medium mb-2 text-muted-foreground">AI Suggestion:</p>
            <div className="flex justify-between items-center bg-accent/10 p-2 rounded border border-accent/30">
              <span className="font-semibold text-accent-foreground">{suggestion}</span>
              <Button size="sm" onClick={() => onSuggestion(suggestion)} variant="outline" className="border-accent text-accent hover:bg-accent/20">
                Apply
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default DealStageAssistant;
