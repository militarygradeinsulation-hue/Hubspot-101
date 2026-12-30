"use client";

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import InstructionCard from '@/components/instruction-card';
import DealStageAssistant from './deal-stage-assistant'; 
import { useAppContext } from '@/context/app-context';
import { DEAL_STAGES, STEPS } from '@/lib/constants';
import type { Deal } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { Briefcase, PlusCircle, CheckCircle, Users } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { formatDistanceToNow } from 'date-fns';

const CreateDealStep = () => {
  const { activeStep, addDeal, contacts, deals, goToNextStep } = useAppContext();
  const [dealName, setDealName] = useState('');
  const [dealStage, setDealStage] = useState('');
  const [selectedContactId, setSelectedContactId] = useState<string>('');
  const { toast } = useToast();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleCreateDeal = () => {
    if (!dealName.trim()) {
      toast({ title: "Deal Name Required", description: "Please enter a name for the deal.", variant: "destructive" });
      return;
    }
    if (!dealStage) {
      toast({ title: "Deal Stage Required", description: "Please select a stage for the deal.", variant: "destructive" });
      return;
    }

    const newDeal: Deal = {
      id: String(Date.now()),
      name: dealName,
      stage: dealStage,
      contactId: selectedContactId || undefined,
      timestamp: new Date(),
    };
    addDeal(newDeal);
    toast({ 
      title: "Deal Created!", 
      description: `Deal "${dealName}" created in stage "${dealStage}".`,
      className: "bg-accent text-accent-foreground"
    });
    setDealName('');
    setDealStage('');
    setSelectedContactId('');
    // Optionally move to next step, or let user create more deals.
    // For tutorial flow, let's move to next:
    // setTimeout(() => goToNextStep(), 1000);
  };
  
  const handleAISuggestion = (suggestedStage: string) => {
    if (DEAL_STAGES.includes(suggestedStage)) {
      setDealStage(suggestedStage);
      toast({ title: "AI Suggestion Applied", description: `Deal stage set to "${suggestedStage}".` });
    } else {
      toast({ title: "Invalid AI Suggestion", description: `Stage "${suggestedStage}" is not a valid option. Please select manually.`, variant: "destructive" });
    }
  };

  if (!mounted) {
    return (
       <div className="space-y-6">
        <InstructionCard 
            title={activeStep.title}
            instruction={activeStep.instruction}
            prompt={activeStep.prompt}
        />
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <InstructionCard 
        title={activeStep.title}
        instruction={activeStep.instruction}
        prompt={activeStep.prompt}
      />
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center"><PlusCircle className="mr-2 h-5 w-5 text-primary" /> Create New Deal</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label htmlFor="dealName" className="block text-sm font-medium text-foreground mb-1">Deal Name</label>
              <Input 
                id="dealName"
                type="text" 
                placeholder="e.g., New Project Q3" 
                value={dealName} 
                onChange={(e) => setDealName(e.target.value)} 
                aria-label="Deal Name"
              />
            </div>

            <div>
              <label htmlFor="dealStage" className="block text-sm font-medium text-foreground mb-1">Deal Stage</label>
              <Select value={dealStage} onValueChange={setDealStage}>
                <SelectTrigger id="dealStage" aria-label="Deal Stage">
                  <SelectValue placeholder="Select a stage" />
                </SelectTrigger>
                <SelectContent>
                  {DEAL_STAGES.map(stage => (
                    <SelectItem key={stage} value={stage}>{stage}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {contacts.length > 0 && (
              <div>
                <label htmlFor="contactSelect" className="block text-sm font-medium text-foreground mb-1">Assign to Contact (Optional)</label>
                <Select value={selectedContactId} onValueChange={setSelectedContactId}>
                  <SelectTrigger id="contactSelect" aria-label="Select Contact">
                    <SelectValue placeholder="Select a contact" />
                  </SelectTrigger>
                  <SelectContent>
                    {contacts.map(contact => (
                      <SelectItem key={contact.id} value={contact.id}>{contact.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            <Button onClick={handleCreateDeal} className="w-full">
              <Briefcase className="mr-2 h-4 w-4" />
              Create Deal
            </Button>
          </CardContent>
        </Card>
        
        <DealStageAssistant onSuggestion={handleAISuggestion} />
      </div>

      {deals.length > 0 && (
        <Card className="mt-6 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center"><Briefcase className="mr-2 h-5 w-5 text-primary" /> Recent Deals</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {deals.slice(0, 5).map(deal => (
                <li key={deal.id} className="p-3 border rounded-md bg-muted/30 flex justify-between items-center">
                  <div>
                    <p className="font-semibold text-foreground">{deal.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {contacts.find(c => c.id === deal.contactId)?.name || 'No contact assigned'} - {deal.timestamp ? formatDistanceToNow(new Date(deal.timestamp), { addSuffix: true }) : ''}
                    </p>
                  </div>
                  <Badge variant={deal.stage === 'Closed Won' ? 'default' : (deal.stage === 'Closed Lost' ? 'destructive' : 'secondary')} className={deal.stage === 'Closed Won' ? 'bg-accent text-accent-foreground' : ''}>
                    {deal.stage}
                  </Badge>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

    </div>
  );
};

export default CreateDealStep;
