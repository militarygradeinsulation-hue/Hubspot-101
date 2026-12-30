"use client";

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface InstructionCardProps {
  title: string;
  instruction?: string;
  prompt?: string;
}

const InstructionCard = ({ title, instruction, prompt }: InstructionCardProps) => {
  return (
    <Card className="w-full max-w-lg text-center shadow-xl">
      <CardHeader>
        <CardTitle className="text-3xl font-headline text-primary">{title}</CardTitle>
        {instruction && (
          <CardDescription className="text-md text-muted-foreground">
            {instruction}
          </CardDescription>
        )}
      </CardHeader>
      <CardContent>
        {prompt && <p className="text-lg">{prompt}</p>}
      </CardContent>
    </Card>
  );
};

export default InstructionCard;
