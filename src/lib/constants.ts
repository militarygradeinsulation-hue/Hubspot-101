
import type { StepConfig, Contact, EmailTemplate, ResourceConfig, GlossaryTerm, ResourceLink, PracticeStepConfig } from './types';
import { UserCog, Download, Workflow, ListChecks, FileText, UsersRound, BarChart3, Columns, UserCheck, LayoutDashboard, Zap, CheckCircle, LibraryBig, Link as LinkIconLucide, BookMarked, HelpCircle } from 'lucide-react';

export const APP_TITLE = "HubSpot 101";
export const LOGO_SVG = `<svg width="32" height="32" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
<circle cx="50" cy="50" r="45" fill="hsl(var(--primary))"/>
<path d="M35 65L35 35L50 42.5L50 57.5L35 65Z" fill="hsl(var(--primary-foreground))"/>
<path d="M50 57.5L50 42.5L65 35L65 65L50 57.5Z" fill="hsl(var(--primary-foreground))" opacity="0.7"/>
</svg>`;

// STEPS array now holds all tutorial content, using the enriched StepConfig type
export const STEPS: StepConfig[] = [
  {
    id: "assigning-contact-owners",
    stepNumber: 1,
    title: "Assigning Contact Owners",
    icon: UserCog,
    prompt: "Learn why assigning owners to contacts is crucial for accountability and effective follow-up in HubSpot.",
    scenario: "A lead is imported, but no owner is set. Follow-up calls go unanswered because no one knows who is responsible.",
    whyItMatters: "Ownership ensures accountability and timely follow-up.",
    bestPractice: "Always select the <strong>Contact Owner</strong> field when importing or creating contacts. Use a naming convention in HubSpot so each record clearly shows who owns it, e.g. \"John Doe – OCD Sales\".",
    choicesAndOutcomes: {
      positive: { choice: "Assign Owner", outcome: "Leads have clear points of contact, follow-ups happen on time, and conversion rates improve." },
      negative: { choice: "Skip Owner", outcome: "Leads pile up unclaimed, calls go unanswered, and opportunities slip away, hurting monthly targets." }
    },
    externalLink: { text: "How to set (or change) the owner on any record so every lead has accountability.", url: "https://knowledge.hubspot.com/records/how-to-set-a-record-owner" }
  },
  {
    id: "consistent-data-imports",
    stepNumber: 2,
    title: "Consistent Data Imports",
    icon: Download,
    prompt: "Discover best practices for importing data to maintain integrity and avoid common pitfalls.",
    scenario: "CSV uploads produce blank email or phone fields due to mismatched headers and hidden import settings.",
    whyItMatters: "Incomplete or duplicate records prevent outreach, skew analytics, and waste contact tokens when ZoomInfo enrichment runs on unclean data.",
    bestPractice: "<ol><li>Standardize your import template. The CSV should have exact column headers: <strong>Email</strong>, <strong>First Name</strong>, <strong>Last Name</strong>, <strong>Phone</strong>, <strong>Company</strong>.</li><li>Before each import, click <strong>Import Settings</strong> and verify that options like <strong>Automatically enrich contacts from ZoomInfo</strong> or <strong>Add to marketing contacts</strong> are toggled correctly to avoid unexpected token usage or duplicate records.</li><li>Run the <strong>Preview</strong> step to catch header mismatches or duplicate warnings, then correct errors in the file before confirming.</li></ol>",
    choicesAndOutcomes: {
      positive: { choice: "Follow Best Practices", outcome: "Imports complete cleanly, duplicates are flagged or prevented, ZoomInfo enrichment only enriches new leads, and reporting remains accurate." },
      negative: { choice: "Skip Checks", outcome: "Hidden toggles may enrich or convert every record (using up tokens and marketing contact allowances), duplicates slip through, and dashboards show inconsistent data." }
    },
    externalLink: { text: "Prepare your CSV/XLSX with the correct headers and import without missing or mismatched fields.", url: "https://knowledge.hubspot.com/import-and-export/set-up-your-import-file" }
  },
  {
    id: "structured-deal-pipelines",
    stepNumber: 3,
    title: "Structured Deal Pipelines",
    icon: Workflow,
    prompt: "Understand the importance of structured deal pipelines for accurate forecasting and sales management.",
    scenario: "Deals are created but skip stages or use custom names, making forecasting unreliable.",
    whyItMatters: "Accurate pipeline data drives better revenue projections.",
    bestPractice: "Use HubSpot’s default stages: <strong>Prospect</strong>, <strong>Contacted</strong>, <strong>Proposal Sent</strong>, <strong>Negotiation</strong>, <strong>Closed Won/Lost</strong>. Train the team to move deals step-by-step and avoid ad hoc labels.",
    choicesAndOutcomes: {
      positive: { choice: "Follow Standard Pipeline", outcome: "Forecasts align with actual sales, management plans resources effectively, and confidence grows." },
      negative: { choice: "Skip or Rename Stages", outcome: "Pipeline becomes a tangle, forecasts miss the mark, and leadership loses trust in data." }
    },
    externalLink: { text: "Create and customize deal pipelines so deals flow logically through Prospect → Contacted → Proposal → Closed.", url: "https://knowledge.hubspot.com/object-settings/set-up-and-customize-pipelines" }
  },
  {
    id: "automated-follow-up-tasks",
    stepNumber: 4,
    title: "Automated Follow-Up Tasks",
    icon: ListChecks,
    prompt: "Learn how automating follow-up tasks can improve efficiency and ensure no lead is forgotten.",
    scenario: "Sales reps forget to follow up because manual task creation relies on memory and hidden notification settings remain off.",
    whyItMatters: "Missed follow-ups cause leads to go cold, reducing conversion rates and making the team appear unresponsive.",
    bestPractice: "<ol><li>After logging a call or meeting, click <strong>Create Task</strong> in HubSpot and set a clear title and due date.</li><li>In <strong>Notification Settings</strong>, enable email and in-app reminders so tasks ping you automatically.</li><li>Use workflows to automate task creation: e.g., when a deal moves to <strong>Contacted</strong>, HubSpot creates a follow-up task for the owner due in 2 days.</li></ol>",
    choicesAndOutcomes: {
      positive: { choice: "Enable Reminders & Automation", outcome: "Every follow-up is scheduled, reminders fire reliably, reps stay on top of leads, and win rates increase." },
      negative: { choice: "Leave Defaults", outcome: "Tasks go uncreated or unreminded, leads slip through cracks, and prospects lose interest." }
    },
    externalLink: { text: "Turn every call or meeting log into a scheduled reminder so no lead goes cold.", url: "https://knowledge.hubspot.com/tasks/create-tasks" }
  },
  {
    id: "template-driven-email-outreach",
    stepNumber: 5,
    title: "Template-Driven Email Outreach",
    icon: FileText,
    prompt: "Explore how using email templates can lead to more consistent and effective communication.",
    scenario: "Reps write unique emails every time, resulting in inconsistent messaging and lower open rates.",
    whyItMatters: "Templates ensure brand consistency and proven subject lines.",
    bestPractice: "Develop a library of 5–7 email templates in HubSpot for common scenarios: intro, follow-up, proposal delivery, re-engagement. Customize with personalization tokens (e.g., {{contact.firstName}}).",
    choicesAndOutcomes: {
      positive: { choice: "Use Template", outcome: "Messages maintain a professional tone, open rates climb, and brand reputation strengthens." },
      negative: { choice: "Write Ad Hoc", outcome: "Inconsistent messaging confuses recipients, open rates drop, and brand image suffers." }
    },
    externalLink: { text: "Build and insert reusable email templates to ensure consistent, high-performance messaging.", url: "https://knowledge.hubspot.com/templates/create-and-send-templates" }
  },
  {
    id: "duplicate-hygiene-management",
    stepNumber: 6,
    title: "Duplicate & Hygiene Management",
    icon: UsersRound,
    prompt: "Understand the tools and best practices for managing duplicate data and maintaining a clean CRM.",
    scenario: "Multiple records exist for the same person, cluttering the database and skewing metrics.",
    whyItMatters: "Duplicate data wastes credits and confuses reporting.",
    bestPractice: "Use HubSpot’s built-in deduplication tool monthly. Match by email address or company domain. Merge duplicates and archive old records.",
    choicesAndOutcomes: {
      positive: { choice: "Merge Duplicates", outcome: "Database stays lean, credits are saved, and reporting remains accurate." },
      negative: { choice: "Ignore Duplicates", outcome: "Contacts multiply, outreach duplicates annoy prospects, and dashboards show skews." }
    },
    externalLink: { text: "Find, review, and merge duplicate contacts or companies to keep your database clean and reporting accurate.", url: "https://knowledge.hubspot.com/records/deduplication-of-records" }
  },
  {
    id: "training-adoption-tracking",
    stepNumber: 7,
    title: "Training & Adoption Tracking",
    icon: BarChart3,
    prompt: "Learn methods for tracking HubSpot training completion and user adoption within your team.",
    scenario: "Managers cannot see who completed training or which best practices are followed.",
    whyItMatters: "Visibility drives adoption and accountability.",
    bestPractice: "Create an internal HubSpot form for team members to log when they complete each use-case training. Use custom properties on the User record to track progress and run reports for managers.",
    choicesAndOutcomes: {
      positive: { choice: "Log Completion", outcome: "Managers see clear progress, reward high performers, and identify support needs." },
      negative: { choice: "Skip Logging", outcome: "Training gaps persist, managers lack insight, and adoption stalls." }
    },
    externalLink: { text: "Use HubSpot’s analytics tools to measure CRM adoption and track who’s completed each best-practice module.", url: "https://knowledge.hubspot.com/reports/use-analytics-tools-to-measure-crm-adoption" }
  },
  {
    id: "customizing-editing-contact-columns",
    stepNumber: 8,
    title: "Customizing & Editing Contact Columns",
    icon: Columns,
    prompt: "Discover how to customize contact view columns to improve data visibility and workflow efficiency.",
    scenario: "Important fields like <strong>Lead Source</strong>, <strong>Lifecycle Stage</strong>, or <strong>Region</strong> are hidden or buried, so reps miss real-time signals and context.",
    whyItMatters: "Without a tailored view, users waste time clicking into each record, overlook hot leads, and fail to spot trends as data updates live.",
    bestPractice: "<ol><li>In the <strong>Contacts</strong> table, click <strong>Edit Columns</strong> and add properties you need: <strong>Lead Source</strong>, <strong>Lifecycle Stage</strong>, <strong>Last Contacted</strong>, <strong>Region</strong>.</li><li>Drag to reorder columns so the most critical data appears first.</li><li>Save your configuration as the <strong>Default Team View</strong> so everyone sees the same live-updating data.</li><li>Check the <strong>Manage Views</strong> menu regularly for hidden features like date ranges or filter presets that may get turned on without notice.</li></ol>",
    choicesAndOutcomes: {
      positive: { choice: "Customize & Share View", outcome: "Reps see key metrics instantly, track lead activity in real time, and collaborate with consistent context." },
      negative: { choice: "Use Outdated View", outcome: "Hidden filters or default layouts hide new leads or recent activity, causing missed opportunities and confusion." }
    },
    externalLink: { text: "Show only the fields you need (Lifecycle Stage, Lead Source, Region) in your contact views.", url: "https://knowledge.hubspot.com/lists/how-to-customize-list-columns" }
  },
  {
    id: "setting-contact-owners-automatically",
    stepNumber: 9,
    title: "Setting Contact Owners Automatically",
    icon: UserCheck,
    prompt: "Explore methods for automatically assigning contact owners through imports and workflows.",
    scenario: "New leads are imported but default to no owner or are assigned incorrectly, leading to dropped follow-ups.",
    whyItMatters: "Automatically assigning owners ensures each lead has a clear point of contact and helps balance workload across the team.",
    bestPractice: "In import settings or workflows, map the <strong>Contact Owner</strong> field to the current user (use the token {{current_user.email}}). For manual creation, select <strong>Assign to me</strong> checkbox. Regularly review assignments via a contacts dashboard to spot unassigned records.",
    choicesAndOutcomes: {
      positive: { choice: "Auto-Assign", outcome: "Ownership is clear from day one, tasks flow smoothly, and coverage is even." },
      negative: { choice: "Manual Assign Only", outcome: "Some leads remain unowned, rep overload occurs, and select contacts get neglected." }
    },
    externalLink: { text: "Use a workflow to auto-assign the record creator (or a team) as owner by default.", url: "https://knowledge.hubspot.com/workflows/manually-enroll-objects-into-workflows" }
  },
  {
    id: "creating-dashboards-reporting-progress",
    stepNumber: 10,
    title: "Creating Dashboards & Reporting Progress",
    icon: LayoutDashboard,
    prompt: "Learn how to create and utilize dashboards for effective progress reporting and data visualization.",
    scenario: "Reps track activities in spreadsheets, leading to outdated or siloed data and no real-time visibility.",
    whyItMatters: "Dashboards centralize metrics—deals won, tasks completed, emails sent—providing clear progress and performance insights.",
    bestPractice: "Navigate to <strong>Reports > Dashboards</strong>, click <strong>Create Dashboard</strong>, select metrics like <strong>Contacts Imported</strong>, <strong>Tasks Created</strong>, <strong>Deals Closed</strong>. Share this dashboard with the team and schedule weekly email summaries to keep everyone updated.",
    choicesAndOutcomes: {
      positive: { choice: "Use Dashboards", outcome: "Team always sees live progress, leadership makes data-driven decisions, and morale improves with transparency." },
      negative: { choice: "Stick to Spreadsheets", outcome: "Reports lag, errors creep in, and visibility suffers." }
    },
    externalLink: { text: "Build, share, and schedule dashboards so every user sees live KPIs—Contacts Imported, Deals Closed, Tasks Done.", url: "https://knowledge.hubspot.com/dashboards/manage-your-dashboards" }
  },
  {
    id: "advanced-follow-up-task-automation",
    stepNumber: 11,
    title: "Advanced Follow-Up Task Automation",
    icon: Zap,
    prompt: "Dive deeper into automating follow-up tasks using advanced workflow capabilities in HubSpot.",
    scenario: "Manual task creation takes time and relies on memory, causing inconsistency.",
    whyItMatters: "Automating task creation ensures no follow-up is missed, improving conversion and freeing reps to focus on conversations.",
    bestPractice: "Build a workflow: When a deal moves to <strong>Contacted</strong>, automatically create a follow-up task for the deal owner due in 3 days with the title \"Check in on {{deal.name}}\". This way, every opportunity triggers a timely reminder without manual effort.",
    choicesAndOutcomes: {
      positive: { choice: "Implement Automation", outcome: "Tasks generate themselves, reps stay on schedule, and conversion rates climb." },
      negative: { choice: "Skip Automation", outcome: "Reps forget tasks, manual entry errors occur, and leads cool off." }
    },
    externalLink: { text: "Automate task creation when deals move stages, form submissions occur, or email links are clicked.", url: "https://knowledge.hubspot.com/object-settings/automate-deal-pipelines" }
  }
];


export const DEAL_STAGES: string[] = ["Prospect", "Contacted", "Proposal Sent", "Negotiation", "Closed Won", "Closed Lost"];

export const EMAIL_TEMPLATES: EmailTemplate[] = [
  { id: "hello", name: "Hello", subject: "Quick Hello from [Your Company]", body: "Hi [Contact Name],\n\nJust wanted to reach out and say hello.\n\nBest,\n[Your Name]" },
  { id: "thanks", name: "Thanks", subject: "Thank You!", body: "Hi [Contact Name],\n\nThanks for your time today.\n\nBest,\n[Your Name]" },
  { id: "follow-up", name: "Follow-up", subject: "Following Up", body: "Hi [Contact Name],\n\nJust wanted to follow up on our previous conversation.\n\nBest,\n[Your Name]" },
];

export const SAMPLE_CONTACTS: Contact[] = [
  { id: '1', name: 'Alice Wonderland', email: 'alice@example.com', phone: '123-456-7890', company: 'Wonderland Inc.', city: 'New York' },
  { id: '2', name: 'Bob The Builder', email: 'bob@example.com', phone: '234-567-8901', company: 'Builders Co.', city: 'London' },
  { id: '3', name: 'Charlie Brown', email: 'charlie@example.com', phone: '345-678-9012', company: 'Peanuts LLC', city: 'New York' },
  { id: '4', name: 'Diana Prince', email: 'diana@example.com', phone: '456-789-0123', company: 'Themyscira Corp.', city: 'Paris' },
  { id: '5', name: 'Edward Scissorhands', email: 'edward@example.com', phone: '567-890-1234', company: 'Creations Ltd.', city: 'London' },
];

export const SAMPLE_CSV_CONTENT = `Name,Email,Phone,Company,City
Alice Wonderland,alice@example.com,123-456-7890,Wonderland Inc.,New York
Bob The Builder,bob@example.com,234-567-8901,Builders Co.,London
Charlie Brown,charlie@example.com,345-678-9012,Peanuts LLC,New York
`;

export const COMPLETED_STEP_ICON = CheckCircle;

export const RESOURCES_CONFIG: ResourceConfig[] = [
  {
    id: 'use-cases',
    name: 'Use-Case Library',
    icon: LibraryBig,
    path: '/use-cases',
    title: 'HubSpot Use-Case Library',
    description: 'Real-world examples of how teams can leverage HubSpots full power.'
  },
  {
    id: 'practice-quiz',
    name: 'Practice Quiz',
    icon: ListChecks, // Or another suitable icon like FileText
    path: '/practice/quiz',
    title: 'Practice Quiz',
    description: 'Test your HubSpot knowledge.'
  }
];

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    term: "Active List",
    definition: "A dynamic list that updates automatically when contacts meet (or lose) the specified filter criteria."
  },
  {
    term: "Activity",
    definition: "A logged interaction—such as a call, email, or meeting—that appears on a contact’s record."
  },
  {
    term: "Ad Campaign",
    definition: "A group of ads managed through HubSpot’s Ads tool, targeting specific audiences and tracking their performance."
  },
  {
    term: "Call-to-Action",
    definition: "A button or link prompting visitors to take a specific action, like downloading an ebook or requesting a demo."
  },
  {
    term: "Campaign",
    definition: "An umbrella that groups together marketing assets and activities—such as emails, ads, and landing pages—for unified tracking."
  },
  {
    term: "Company",
    definition: "A record for a business or organization, storing details like name, industry, and size."
  },
  {
    term: "Contact",
    definition: "An individual record for someone you communicate with (their name, email, phone, and interaction history)."
  },
  {
    term: "Contact Owner",
    definition: "The HubSpot user assigned responsibility for managing and nurturing a particular contact."
  },
  {
    term: "Conversion Rate",
    definition: "The percentage of visitors who take a desired action—such as submitting a form or clicking a CTA—out of the total visitors."
  },
  {
    term: "Custom Object",
    definition: "A user-defined record type for storing specialized business data outside of standard objects."
  },
  {
    term: "Dashboard",
    definition: "A visual collection of reports and metrics to monitor performance at a glance."
  },
  {
    term: "Deal",
    definition: "A record of potential revenue that you track through stages in your sales pipeline."
  },
  {
    term: "Deal Stage",
    definition: "An individual step within a Pipeline that represents progress towards closing a Deal."
  },
  {
    term: "Email Template",
    definition: "A reusable email with placeholders for personalization to speed up outreach."
  },
  {
    term: "Form",
    definition: "A web form embedded on a page to collect information from visitors and turn them into contacts."
  },
  {
    term: "Form Submission",
    definition: "A record indicating when a visitor completed and sent a Form, creating or updating a Contact."
  },
  {
    term: "Landing Page",
    definition: "A standalone page designed to convert visitors into leads, often by offering content or a demo."
  },
  {
    term: "Lifecycle Stage",
    definition: "A property on a Contact or Company indicating their stage in the buyer’s journey, e.g., Subscriber, Lead, or Customer."
  },
  {
    term: "Lead",
    definition: "An unqualified contact who has shown interest but hasn’t yet been vetted or assigned."
  },
  {
    term: "List",
    definition: "A group of contacts filtered by shared properties or behaviors, used for segmentation and targeting."
  },
  {
    term: "Meeting",
    definition: "A scheduled event on a Contact record, often arranged via HubSpot’s Meetings tool and synced to your calendar."
  },
  {
    term: "Persona",
    definition: "A semi-fictional profile representing your ideal customer, based on real data and research."
  },
  {
    term: "Pipeline",
    definition: "A visual representation of deal stages that tracks progress from prospect to closed-won."
  },
  {
    term: "Property",
    definition: "A field on a record (contact, company, deal, etc.) that stores a specific piece of information."
  },
  {
    term: "Report",
    definition: "A detailed view of data—like number of deals closed or emails sent—often visualized as charts or tables."
  },
  {
    term: "Report Builder",
    definition: "HubSpot’s tool for creating custom reports by selecting data sources, filters, and visualization types."
  },
  {
    term: "Sequence",
    definition: "A series of personalized follow-up emails and tasks sent to a Contact over time to nurture relationships."
  },
  {
    term: "Static List",
    definition: "A one-time snapshot of contacts saved at import time that does not update automatically."
  },
  {
    term: "Task",
    definition: "A reminder to follow up with a contact at a scheduled date and time."
  },
  {
    term: "Ticket",
    definition: "A record for a customer support or service request that needs resolution."
  },
  {
    term: "Ticket Pipeline",
    definition: "A set of stages for tracking the progress of support tickets from open to closed."
  },
  {
    term: "Webhook",
    definition: "A way for external applications to send real-time data to HubSpot when specific events occur."
  },
  {
    term: "Workflow",
    definition: "An automated sequence of actions (emails, tasks, property updates) triggered by specific criteria."
  }
];

export const RESOURCE_PANEL_LINKS: ResourceLink[] = [
  {
    title: "Import Contacts",
    displayLink: "https://www.youtube.com/watch?v=MjqUMY6CWFQ"
  },
  {
    title: "Send a Test Email",
    displayLink: "https://www.youtube.com/watch?v=Oq4SUakoeAQ"
  },
  {
    title: "Create a Task",
    displayLink: "https://www.youtube.com/watch?v=Un2OWROytrk"
  },
  {
    title: "Build a Deal Pipeline",
    displayLink: "https://www.youtube.com/watch?v=IRgh2quy71E"
  },
  {
    title: "Set Up a Workflow",
    displayLink: "https://www.youtube.com/watch?v=2yoYCe7-IiA"
  },
  {
    title: "Create an Email Template",
    displayLink: "https://www.youtube.com/watch?v=nGqNhpc8qiY"
  }
];

export const PRACTICE_STEPS_CONFIG: PracticeStepConfig[] = [
  {
    id: 'practice-view',
    title: 'Practice: View & Filter Contacts',
    instruction: 'Toggle columns and use filters to find specific segments.',
    prompt: 'Try searching for "New York" to see contacts in that city.',
    icon: UsersRound
  },
  {
    id: 'practice-import',
    title: 'Practice: Import Contacts from CSV',
    instruction: 'Download the sample, then upload it to simulate a bulk import.',
    prompt: 'Ensure you map the "Email" and "Name" columns correctly.',
    icon: Download
  },
  {
    id: 'practice-email',
    title: 'Practice: Personalized Email Outreach',
    instruction: 'Select a template and a contact to draft a personalized message.',
    prompt: 'Check how the tokens automatically replace [Contact Name].',
    icon: FileText
  },
  {
    id: 'practice-task',
    title: 'Practice: Setting Follow-up Tasks',
    instruction: 'Assign a task to a contact with a specific due date.',
    prompt: 'Automated reminders work best when titles are descriptive.',
    icon: ListChecks
  }
];

    

    