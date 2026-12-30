
"use client";

import React, { useState, useEffect, ReactNode } from 'react';
import { usePasscode } from '@/context/passcode-context';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Lock, KeyRound } from 'lucide-react';
import { APP_TITLE } from '@/lib/constants';

const CORRECT_PASSCODE = '9822';

const LockScreen = ({ children }: { children: ReactNode }) => {
  const { isUnlocked, isLocked, lock, unlock } = usePasscode();
  const [passcode, setPasscode] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    // If the app is already unlocked (e.g., via sessionStorage), do nothing.
    if (isUnlocked) {
      return;
    }
    
    // Set a timer to lock the application after 1 minute (60,000 ms).
    const timerId = setTimeout(() => {
      // This will only trigger if the app hasn't been unlocked within the first minute.
      if (!isUnlocked) {
        lock();
      }
    }, 60000);

    // Clean up the timer if the component unmounts or if the user unlocks.
    return () => clearTimeout(timerId);
  }, [isUnlocked, lock]);

  const handlePasscodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode === CORRECT_PASSCODE) {
      unlock();
    } else {
      toast({
        title: "Incorrect Passcode",
        description: "Please try again.",
        variant: "destructive",
      });
      setPasscode('');
    }
  };
  
  // If the app is not locked, show the content. This allows the initial 1-minute access.
  if (!isLocked) {
    return <>{children}</>;
  }

  // If the timer has expired and locked the app, show the passcode screen.
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <Card className="w-full max-w-sm text-center shadow-xl">
        <CardHeader>
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 mb-4">
            <Lock className="h-6 w-6 text-primary" />
          </div>
          <CardTitle className="text-2xl font-headline text-primary">Full Access Required</CardTitle>
          <CardDescription className="text-md text-muted-foreground">
            Please enter the passcode to continue using {APP_TITLE}.
          </CardDescription>
        </CardHeader>
        <CardContent>
           <form onSubmit={handlePasscodeSubmit} className="space-y-4">
              <div className="relative">
                 <KeyRound className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="password"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  placeholder="Enter Passcode"
                  className="pl-10 text-center"
                  aria-label="Passcode"
                  autoFocus
                />
              </div>
              <Button type="submit" className="w-full">
                Unlock
              </Button>
            </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default LockScreen;
