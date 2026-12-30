
export interface Contact {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  city?: string;
}

export interface Deal {
  id: string;
  name: string;
  stage: string;
  contactId?: string;
  value?: number;
  timestamp?: Date;
}

export interface Task {
  id: string;
  contactId: string;
  contactName: string;
  followUpDate: Date;
  description?: string;
  timestamp?: Date;
}

export interface EmailTemplate {
  id:string;
  name: string;
  subject: string;
  body: string;
}

export interface UseCaseChoiceOutcome {
  choice: string;
  outcome: string;
}

export interface ExternalLink {
  text: string;
  url: string;
}

// StepConfig is now the comprehensive "TutorialStep" data type
export type StepConfig = {
  id: string;
  stepNumber: number;
  title: string;
  icon?: React.ElementType;
  instruction?: string;
  scenario: string;
  whyItMatters: string;
  bestPractice: string;
  choicesAndOutcomes?: {
    positive: UseCaseChoiceOutcome;
    negative: UseCaseChoiceOutcome;
  };
  prompt: string;
  externalLink?: ExternalLink; // Added external link
};

export interface ResourceConfig {
  id: string;
  name: string;
  icon?: React.ElementType;
  path: string;
  title: string;
  description?: string;
}

export interface GlossaryTerm {
  term: string;
  definition: string;
  hubspotLink?: string; 
  relatedUseCaseIds?: string[];
}

export interface ResourceLink {
  title: string;
  displayLink: string; // Changed from 'link' to 'displayLink' and removed icon
}

export interface PracticeStepConfig {
  id: string;
  title: string;
  instruction: string;
  prompt: string;
  icon?: React.ElementType;
}
