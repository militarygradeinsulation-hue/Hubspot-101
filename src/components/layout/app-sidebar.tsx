"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { STEPS, RESOURCES_CONFIG, COMPLETED_STEP_ICON } from '@/lib/constants';
import { useAppContext } from '@/context/app-context';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { ChevronRight, LibraryBig } from 'lucide-react';

interface AppSidebarProps {
  className?: string;
  closeMobileMenu?: () => void;
}

const AppSidebar = ({ className, closeMobileMenu }: AppSidebarProps) => {
  const { currentStepIndex, setCurrentStepIndex, setShowWelcome, completedSteps } = useAppContext();
  const pathname = usePathname();

  const handleStepClick = (index: number) => {
    setShowWelcome(false); 
    setCurrentStepIndex(index);
    closeMobileMenu?.();
  };

  const handleResourceClick = () => {
    closeMobileMenu?.();
  };

  const isResourcePage = pathname.startsWith('/use-cases') || pathname.startsWith('/practice');


  return (
    <aside className={cn("h-full w-72 flex-shrink-0 border-r bg-card shadow-sm", className)}>
      <ScrollArea className="h-full py-4">
        <div className="px-3 py-2">
          <h2 className="mb-2 px-4 text-lg font-semibold tracking-tight font-headline">
            Tutorial Steps
          </h2>
          <nav className="grid items-start gap-1">
            {STEPS.map((step, index) => {
              const isCompleted = completedSteps.includes(index) && index !== currentStepIndex;
              const isActive = currentStepIndex === index && !isResourcePage;
              const IconComponent = step.icon;
              const CompletedIcon = COMPLETED_STEP_ICON;

              return (
                <Button
                  key={step.id}
                  variant={isActive ? 'default' : 'ghost'} 
                  className={cn(
                    "w-full justify-start text-left h-auto py-2 whitespace-normal break-words"
                  )}
                  onClick={() => handleStepClick(index)}
                  aria-current={isActive ? "step" : undefined}
                >
                  <div className="flex items-center">
                    {isCompleted && CompletedIcon && <CompletedIcon className="mr-2 h-4 w-4 text-green-500 flex-shrink-0" />}
                    {!isCompleted && IconComponent && <IconComponent className="mr-2 h-4 w-4 flex-shrink-0" />}
                    <span className="flex-1">{step.stepNumber}. {step.title}</span>
                  </div>
                </Button>
              );
            })}
          </nav>
        </div>
        <Separator className="my-4" />
        <div className="px-3 py-2">
          <h2 className="mb-2 px-4 text-lg font-semibold tracking-tight font-headline">
            Resources
          </h2>
          <nav className="grid items-start gap-1">
            {RESOURCES_CONFIG.map((resource) => {
               const IconComponent = resource.icon || LibraryBig;
               return (
                <Link 
                  key={resource.id} 
                  href={resource.path}
                  onClick={handleResourceClick}
                  className={cn(
                    "flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground",
                    pathname === resource.path ? "bg-accent text-accent-foreground" : "text-muted-foreground transition-colors"
                  )}
                  aria-current={pathname === resource.path ? "page" : undefined}
                >
                  <IconComponent className="h-4 w-4" />
                  <span>{resource.name}</span>
                  {pathname === resource.path && <ChevronRight className="ml-auto h-4 w-4" />}
                </Link>
              );
            })}
          </nav>
        </div>
      </ScrollArea>
    </aside>
  );
};

export default AppSidebar;
