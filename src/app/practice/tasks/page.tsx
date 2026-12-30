
"use client";

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { PRACTICE_STEPS_CONFIG, SAMPLE_CONTACTS } from '@/lib/constants';
import type { Task, Contact } from '@/lib/types';
import { cn } from '@/lib/utils';
import { format, formatDistanceToNow, isPast } from 'date-fns';
import AppLayout from '@/components/layout/app-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CalendarIcon, ListChecks, PlusCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const PracticeTasksPage = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [selectedContactId, setSelectedContactId] = useState<string>('');
  const [followUpDate, setFollowUpDate] = useState<Date | undefined>(undefined);
  const [taskDescription, setTaskDescription] = useState('');
  const { toast } = useToast();
  const config = PRACTICE_STEPS_CONFIG.find(s => s.id === 'practice-task')!;

  useEffect(() => {
    setContacts(SAMPLE_CONTACTS); // Load sample contacts
  }, []);

  const handleCreateTask = () => {
    if (!selectedContactId) {
      toast({ title: "Contact Required", description: "Please select a contact.", variant: "destructive" });
      return;
    }
    if (!followUpDate) {
      toast({ title: "Date Required", description: "Please pick a follow-up date.", variant: "destructive" });
      return;
    }
     if (!taskDescription.trim()) {
      toast({ title: "Description Required", description: "Please enter a task description.", variant: "destructive" });
      return;
    }

    const contact = contacts.find(c => c.id === selectedContactId);
    if (!contact) {
      toast({ title: "Contact Not Found", description: "Selected contact is invalid.", variant: "destructive" });
      return;
    }

    const newTask: Task = {
      id: String(Date.now()),
      contactId: selectedContactId,
      contactName: contact.name,
      followUpDate: followUpDate,
      description: taskDescription,
      timestamp: new Date(),
    };
    setTasks(prevTasks => [newTask, ...prevTasks]); // Prepend new task
    toast({ 
      title: "Task Created!", 
      description: `Follow-up task for ${contact.name} set for ${format(followUpDate, "PPP")}.`,
      className: "bg-accent text-accent-foreground"
    });
    setSelectedContactId('');
    setFollowUpDate(undefined);
    setTaskDescription('');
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
              <label htmlFor="practiceTaskContact" className="block text-sm font-medium text-foreground mb-1">Select Contact</label>
              <Select value={selectedContactId} onValueChange={setSelectedContactId}>
                <SelectTrigger id="practiceTaskContact" aria-label="Select Contact for Task">
                  <SelectValue placeholder="Select a contact" />
                </SelectTrigger>
                <SelectContent>
                  {contacts.map(contact => (
                    <SelectItem key={contact.id} value={contact.id}>{contact.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label htmlFor="practiceTaskDate" className="block text-sm font-medium text-foreground mb-1">Follow-up Date</label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    id="practiceTaskDate"
                    variant={"outline"}
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !followUpDate && "text-muted-foreground"
                    )}
                    aria-label="Pick follow-up date"
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {followUpDate ? format(followUpDate, "PPP") : <span>Pick a date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={followUpDate}
                    onSelect={setFollowUpDate}
                    initialFocus
                    disabled={(date) => date < new Date(new Date().setHours(0,0,0,0))} 
                  />
                </PopoverContent>
              </Popover>
            </div>
             <div>
                <label htmlFor="practiceTaskDescription" className="block text-sm font-medium text-foreground mb-1">Task Description</label>
                <Textarea 
                    id="practiceTaskDescription"
                    placeholder="e.g., Call about renewal, Send brochure..."
                    value={taskDescription}
                    onChange={(e) => setTaskDescription(e.target.value)}
                    aria-label="Task Description"
                />
            </div>
            <Button onClick={handleCreateTask} disabled={!selectedContactId || !followUpDate || !taskDescription.trim()} className="w-full sm:w-auto">
              <PlusCircle className="mr-2 h-4 w-4" /> Create Task
            </Button>
          </CardContent>
        </Card>

        {tasks.length > 0 && (
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="text-xl font-headline text-primary flex items-center">
                <ListChecks className="mr-2 h-5 w-5" /> Created Tasks
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 max-h-[300px] overflow-y-auto">
                {tasks.map(task => (
                  <li key={task.id} className="p-3 border rounded-md bg-muted/30">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="font-semibold text-foreground">{task.description}</p>
                            <p className="text-sm text-muted-foreground">For: {task.contactName}</p>
                        </div>
                        <Badge variant={isPast(new Date(task.followUpDate)) && !task.description?.toLowerCase().includes('completed') ? "destructive" : "outline"}>
                            Due {formatDistanceToNow(new Date(task.followUpDate), { addSuffix: true })}
                        </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">Created: {task.timestamp ? formatDistanceToNow(new Date(task.timestamp), { addSuffix: true }) : ''}</p>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}
      </div>
    </AppLayout>
  );
};

export default PracticeTasksPage;
