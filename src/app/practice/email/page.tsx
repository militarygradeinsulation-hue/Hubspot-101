
"use client";

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { PRACTICE_STEPS_CONFIG, SAMPLE_CONTACTS, EMAIL_TEMPLATES } from '@/lib/constants';
import type { Contact, EmailTemplate } from '@/lib/types';
import AppLayout from '@/components/layout/app-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Send, Mail } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';


const PracticeEmailPage = () => {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [selectedContactId, setSelectedContactId] = useState<string>('');
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>('');
  const [customMessage, setCustomMessage] = useState('');
  const [emailSubject, setEmailSubject] = useState('');
  const [lastSentEmail, setLastSentEmail] = useState<string | null>(null);
  const { toast } = useToast();
  const config = PRACTICE_STEPS_CONFIG.find(s => s.id === 'practice-email')!;

  useEffect(() => {
    setContacts(SAMPLE_CONTACTS); // Load sample contacts
  }, []);

  useEffect(() => {
    if (selectedTemplateId) {
      const template = EMAIL_TEMPLATES.find(t => t.id === selectedTemplateId);
      if (template) {
        const contact = contacts.find(c => c.id === selectedContactId);
        const userName = "Your Name"; // Placeholder for user name
        const companyName = "Your Company"; // Placeholder for company name

        let body = template.body;
        let subject = template.subject;

        if(contact) {
            body = body.replace(/\[Contact Name\]/gi, contact.name);
            subject = subject.replace(/\[Contact Name\]/gi, contact.name);
        }
        body = body.replace(/\[Your Name\]/gi, userName);
        body = body.replace(/\[Your Company\]/gi, companyName);
        subject = subject.replace(/\[Your Company\]/gi, companyName);
        
        setCustomMessage(body);
        setEmailSubject(subject);
      }
    } else {
      // Don't clear if user is typing manually and deselects template
      // setCustomMessage('');
      // setEmailSubject('');
    }
  }, [selectedTemplateId, selectedContactId, contacts]);


  const handleSendEmail = () => {
    if (!selectedContactId) {
      toast({ title: "Contact Required", description: "Please select a contact.", variant: "destructive" });
      return;
    }
     if (!emailSubject.trim()) {
      toast({ title: "Subject Required", description: "Please enter an email subject.", variant: "destructive" });
      return;
    }
    if (!customMessage.trim()) {
      toast({ title: "Message Required", description: "Please write a message.", variant: "destructive" });
      return;
    }

    const contact = contacts.find(c => c.id === selectedContactId);
    if (!contact) {
      toast({ title: "Contact Not Found", description: "Selected contact is invalid.", variant: "destructive" });
      return;
    }

    const emailDetails = {
      to: contact.email,
      contactName: contact.name,
      subject: emailSubject,
      body: customMessage,
    };
    
    console.log("Simulated Email Sent:", emailDetails);
    setLastSentEmail(`To: ${contact.name} <${contact.email}>\nSubject: ${emailSubject}\n\n${customMessage}`);

    toast({ 
      title: "Email Sent (Simulated)!", 
      description: `Email to ${contact.name} has been 'sent'. Check console and confirmation banner.`,
      className: "bg-accent text-accent-foreground"
    });
    
    // Optionally reset fields
    // setSelectedContactId('');
    // setSelectedTemplateId('');
    // setCustomMessage('');
    // setEmailSubject('');
  };


  return (
    <AppLayout>
      <div className="space-y-6">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="text-2xl font-headline text-primary flex items-center">
              {config.icon && <config.icon className="mr-2 h-6 w-6" />}{config.title}
            </CardTitle>
            <CardDescription>{config.instruction} {config.prompt}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label htmlFor="practiceEmailContact" className="block text-sm font-medium text-foreground mb-1">Select Contact</label>
              <Select value={selectedContactId} onValueChange={setSelectedContactId}>
                <SelectTrigger id="practiceEmailContact" aria-label="Select Contact to Email">
                  <SelectValue placeholder="Select a contact" />
                </SelectTrigger>
                <SelectContent>
                  {contacts.map(contact => (
                    <SelectItem key={contact.id} value={contact.id}>{contact.name} ({contact.email})</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label htmlFor="practiceEmailTemplate" className="block text-sm font-medium text-foreground mb-1">Email Template (Optional)</label>
              <Select value={selectedTemplateId} onValueChange={setSelectedTemplateId}>
                <SelectTrigger id="practiceEmailTemplate" aria-label="Select Email Template">
                  <SelectValue placeholder="Choose a template or write your own" />
                </SelectTrigger>
                <SelectContent>
                  {EMAIL_TEMPLATES.map(template => (
                    <SelectItem key={template.id} value={template.id}>{template.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
             <div>
                <label htmlFor="practiceEmailSubject" className="block text-sm font-medium text-foreground mb-1">Subject</label>
                <Input 
                    id="practiceEmailSubject"
                    placeholder="Email Subject"
                    value={emailSubject}
                    onChange={(e) => setEmailSubject(e.target.value)}
                    aria-label="Email Subject"
                />
            </div>
            <div>
              <label htmlFor="practiceEmailMessage" className="block text-sm font-medium text-foreground mb-1">Your Message</label>
              <Textarea 
                id="practiceEmailMessage"
                placeholder="Write your email message here..."
                value={customMessage}
                onChange={(e) => setCustomMessage(e.target.value)}
                rows={8}
                className="min-h-[150px]"
                aria-label="Email Message"
              />
            </div>
            <Button onClick={handleSendEmail} disabled={!selectedContactId || !customMessage.trim() || !emailSubject.trim()} className="w-full sm:w-auto">
              <Send className="mr-2 h-4 w-4" /> Send Email (Simulated)
            </Button>
          </CardContent>
        </Card>

        {lastSentEmail && (
          <Alert variant="default" className="bg-accent/10 border-accent text-accent-foreground">
            <Mail className="h-5 w-5 text-accent mr-2" />
            <AlertDescription>
              <strong className="font-semibold">Last Sent Email (Simulated):</strong>
              <pre className="mt-2 whitespace-pre-wrap text-sm bg-background/50 p-2 rounded-md text-foreground">{lastSentEmail}</pre>
            </AlertDescription>
          </Alert>
        )}
      </div>
    </AppLayout>
  );
};

export default PracticeEmailPage;
