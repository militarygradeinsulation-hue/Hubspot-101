
"use client";

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useToast } from '@/hooks/use-toast';
import type { Deal, Contact } from '@/lib/types';
import AppLayout from '@/components/layout/app-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Briefcase, PlusCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { formatDistanceToNow } from 'date-fns';


const PracticeDealsPage = () => {
  const [deals, setDeals] = useState<Deal[]>([]);
  const [dealName, setDealName] = useState('');
  const [dealStage, setDealStage] = useState('');
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [selectedContactId, setSelectedContactId] = useState<string>('');
  const { toast } = useToast();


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
    setDeals(prevDeals => [newDeal, ...prevDeals]); // Prepend new deal
    toast({ 
      title: "Deal Created!", 
      description: `Deal "${dealName}" created in stage "${dealStage}".`,
      className: "bg-accent text-accent-foreground"
    });
    setDealName('');
    setDealStage('');
    setSelectedContactId('');
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="text-2xl font-headline text-primary flex items-center">
            </CardTitle>
    
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label htmlFor="practiceDealName" className="block text-sm font-medium text-foreground mb-1">Deal Name</label>
              <Input 
                id="practiceDealName"
                type="text" 
                placeholder="e.g., Website Redesign Q4" 
                value={dealName} 
                onChange={(e) => setDealName(e.target.value)} 
                aria-label="Deal Name"
              />
            </div>
            <div>
              <label htmlFor="practiceDealStage" className="block text-sm font-medium text-foreground mb-1">Deal Stage</label>
              <Select value={dealStage} onValueChange={setDealStage}>
                <SelectTrigger id="practiceDealStage" aria-label="Deal Stage">
                  <SelectValue placeholder="Select a stage" />
                </SelectTrigger>
                <SelectContent>  
                </SelectContent>
              </Select>
            </div>
             {contacts.length > 0 && (
              <div>
                <label htmlFor="practiceDealContact" className="block text-sm font-medium text-foreground mb-1">Assign to Contact (Optional)</label>
                <Select value={selectedContactId} onValueChange={setSelectedContactId}>
                  <SelectTrigger id="practiceDealContact" aria-label="Select Contact for Deal">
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
            <Button onClick={handleCreateDeal} className="w-full sm:w-auto">
              <PlusCircle className="mr-2 h-4 w-4" /> Create Deal
            </Button>
          </CardContent>
        </Card>

        {deals.length > 0 && (
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="text-xl font-headline text-primary flex items-center">
                <Briefcase className="mr-2 h-5 w-5" /> Created Deals
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[300px] border rounded-md">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Deal Name</TableHead>
                      <TableHead>Stage</TableHead>
                      <TableHead>Contact</TableHead>
                      <TableHead>Created</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {deals.map((deal) => (
                      <TableRow key={deal.id}>
                        <TableCell className="font-medium">{deal.name}</TableCell>
                        <TableCell>
                            <Badge variant={deal.stage === 'Closed Won' ? 'default' : (deal.stage === 'Closed Lost' ? 'destructive' : 'secondary')} className={deal.stage === 'Closed Won' ? 'bg-accent text-accent-foreground' : ''}>
                                {deal.stage}
                            </Badge>
                        </TableCell>
                        <TableCell>{contacts.find(c => c.id === deal.contactId)?.name || 'N/A'}</TableCell>
                        <TableCell>{deal.timestamp ? formatDistanceToNow(new Date(deal.timestamp), { addSuffix: true }) : 'N/A'}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </ScrollArea>
            </CardContent>
          </Card>
        )}
      </div>
    </AppLayout>
  );
};

export default PracticeDealsPage;
