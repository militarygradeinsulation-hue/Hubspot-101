
"use client";

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import type { Contact, Deal, Task, StepConfig } from '@/lib/types'; // StepConfig is now the enriched type
import { STEPS } from '@/lib/constants';

interface AppContextType {
  currentStepIndex: number;
  setCurrentStepIndex: (index: number) => void;
  activeStep: StepConfig; // This will be the enriched StepConfig
  contacts: Contact[];
  setContacts: React.Dispatch<React.SetStateAction<Contact[]>>;
  addContact: (contact: Contact) => void;
  deals: Deal[];
  setDeals: React.Dispatch<React.SetStateAction<Deal[]>>;
  addDeal: (deal: Deal) => void;
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
  addTask: (task: Task) => void;
  showWelcome: boolean;
  setShowWelcome: (show: boolean) => void;
  goToNextStep: () => void;
  goToPreviousStep: () => void;
  isLastStep: boolean;
  isFirstStep: boolean;
  completedSteps: number[];
  markStepAsCompleted: (index: number) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [deals, setDeals] = useState<Deal[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [showWelcome, setShowWelcome] = useState(true);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  const activeStep = STEPS[currentStepIndex]; // STEPS is now an array of enriched StepConfig
  const isLastStep = currentStepIndex === STEPS.length - 1;
  const isFirstStep = currentStepIndex === 0;
  
  const markStepAsCompleted = (index: number) => {
    if (!completedSteps.includes(index)) {
      setCompletedSteps(prev => [...prev, index]);
    }
  };

  useEffect(() => {
    if (!showWelcome && currentStepIndex > 0) {
        const stepToMark = currentStepIndex -1;
         if (!completedSteps.includes(stepToMark)) {
             markStepAsCompleted(stepToMark);
         }
    }
  }, [currentStepIndex, showWelcome]);


  const addContact = (contact: Contact) => {
    setContacts(prev => [...prev, contact]);
  };

  const addDeal = (deal: Deal) => {
    setDeals(prev => [{...deal, timestamp: new Date()}, ...prev]);
  };

  const addTask = (task: Task) => {
    setTasks(prev => [{...task, timestamp: new Date()}, ...prev]);
  };
  
  const goToNextStep = () => {
    if (!isLastStep) {
      markStepAsCompleted(currentStepIndex);
      setCurrentStepIndex(prev => prev + 1);
    } else {
      markStepAsCompleted(currentStepIndex);
    }
  };

  const goToPreviousStep = () => {
    if (!isFirstStep) {
      setCurrentStepIndex(prev => prev - 1);
    }
  };


  return (
    <AppContext.Provider value={{ 
      currentStepIndex, setCurrentStepIndex, activeStep,
      contacts, setContacts, addContact,
      deals, setDeals, addDeal,
      tasks, setTasks, addTask,
      showWelcome, setShowWelcome,
      goToNextStep, goToPreviousStep,
      isLastStep, isFirstStep,
      completedSteps, markStepAsCompleted
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
