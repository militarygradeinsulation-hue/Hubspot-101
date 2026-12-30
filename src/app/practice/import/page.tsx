
"use client";

import React, { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import { SAMPLE_CSV_CONTENT, PRACTICE_STEPS_CONFIG } from '@/lib/constants';
import type { Contact } from '@/lib/types';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ScrollArea } from '@/components/ui/scroll-area';
import AppLayout from '@/components/layout/app-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Download, UploadCloud, CheckCircle, FileText } from 'lucide-react';

const PracticeImportPage = () => {
  const [importedContacts, setImportedContacts] = useState<Contact[]>([]);
  const [isImporting, setIsImporting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [fileName, setFileName] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();
  const config = PRACTICE_STEPS_CONFIG.find(s => s.id === 'practice-import')!;

  const handleDownloadSample = () => {
    const blob = new Blob([SAMPLE_CSV_CONTENT], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    if (link.download !== undefined) {
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      link.setAttribute('download', 'SampleContacts.csv');
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      const file = event.target.files[0];
       if (file.type === 'text/csv') {
        setFileName(file.name);
        // Clear previous results
        setImportedContacts([]);
        setProgress(0);
      } else {
        toast({ title: "Invalid File Type", description: "Please upload a CSV file.", variant: "destructive" });
        setFileName('');
         if (fileInputRef.current) {
          fileInputRef.current.value = "";
        }
      }
    }
  };

  const parseCSV = (csvText: string): Contact[] => {
    const lines = csvText.split('\n');
    const headers = lines[0].split(',').map(header => header.trim().toLowerCase());
    const contacts: Contact[] = [];

    const nameHeader = headers.includes('name') ? 'name' : (headers.includes('contact name') ? 'contact name' : '');
    const emailHeader = headers.includes('email') ? 'email' : (headers.includes('email address') ? 'email address' : '');
    const phoneHeader = headers.includes('phone') ? 'phone' : (headers.includes('phone number') ? 'phone number' : '');
    const companyHeader = headers.includes('company') ? 'company' : (headers.includes('company name') ? 'company name' : '');
    const cityHeader = headers.includes('city') ? 'city' : '';


    for (let i = 1; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) continue; // Skip empty lines
      const values = line.split(',');
       if (values.length >= headers.length) { // Allow for more columns, only parse mapped ones
        const contact: any = { id: String(Date.now() + i) };
         headers.forEach((header, index) => {
          const val = values[index]?.trim();
          if (header === nameHeader) contact.name = val;
          else if (header === emailHeader) contact.email = val;
          else if (header === phoneHeader) contact.phone = val;
          else if (header === companyHeader) contact.company = val;
          else if (header === cityHeader) contact.city = val;
        });
        if (contact.name && contact.email) {
            contacts.push(contact as Contact);
        }
      }
    }
    return contacts;
  };

  const handleImport = async () => {
    if (!fileInputRef.current?.files?.length) {
      toast({ title: "No File Selected", description: "Please choose a CSV file to import.", variant: "destructive" });
      return;
    }
    const file = fileInputRef.current.files[0];

    setIsImporting(true);
    setProgress(0);

    // Simulate progress for 3 seconds (10 steps * 300ms)
    for (let i = 0; i <= 100; i += 10) {
      await new Promise(resolve => setTimeout(resolve, 300)); 
      setProgress(i);
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      if(text){
        const parsedContacts = parseCSV(text);
        setImportedContacts(parsedContacts);
        toast({ 
            title: "Import Successful!", 
            description: `${parsedContacts.length} contacts imported.`,
            className: "bg-accent text-accent-foreground" 
        });
      } else {
         toast({ title: "Import Failed", description: "Could not read the file content.", variant: "destructive" });
      }
      setIsImporting(false);
    };
    reader.onerror = (error) => {
        console.error("FileReader error:", error);
        toast({ title: "Import Failed", description: "Error reading file.", variant: "destructive" });
        setIsImporting(false);
    }
    reader.readAsText(file);
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="text-2xl font-headline text-primary flex items-center">
              {config.icon && <config.icon className="mr-2 h-6 w-6" />} {config.title}
            </CardTitle>
            <CardDescription>{config.instruction} {config.prompt}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button onClick={handleDownloadSample} variant="outline">
              <Download className="mr-2 h-4 w-4" /> Download SampleContacts.csv
            </Button>
            
            <div className="flex flex-col items-center space-y-4 p-4 border rounded-md">
                <label htmlFor="csv-practice-upload" className="cursor-pointer flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-muted-foreground/50 rounded-lg hover:bg-muted/50 transition-colors">
                    <UploadCloud className="w-10 h-10 text-muted-foreground" />
                    <span className="mt-2 text-sm text-muted-foreground">
                    {fileName || "Click to browse or drag & drop CSV file"}
                    </span>
                    <Input 
                        id="csv-practice-upload"
                        type="file" 
                        accept=".csv" 
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        className="hidden"
                        aria-label="Choose CSV file for practice"
                    />
                </label>
                {fileName && !isImporting && (
                    <p className="text-sm text-muted-foreground">Selected file: {fileName}</p>
                )}


              {isImporting && (
                <div className="w-full space-y-2">
                  <Progress value={progress} className="w-full" />
                  <p className="text-sm text-center text-primary">Importing... {progress}%</p>
                </div>
              )}
              {!isImporting && progress === 100 && importedContacts.length > 0 && (
                <div className="flex items-center text-accent-foreground bg-accent p-2 rounded-md">
                    <CheckCircle className="w-5 h-5 mr-2" />
                    <span>Import completed! {importedContacts.length} contacts loaded.</span>
                </div>
              )}
              <Button onClick={handleImport} disabled={isImporting || !fileName} className="w-full sm:w-auto">
                <UploadCloud className="mr-2 h-4 w-4" /> Import Contacts
              </Button>
            </div>
          </CardContent>
        </Card>

        {importedContacts.length > 0 && (
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="text-xl font-headline text-primary flex items-center">
                <FileText className="mr-2 h-5 w-5" /> Imported Contacts Preview
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[300px] border rounded-md">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Phone</TableHead>
                      <TableHead>Company</TableHead>
                       <TableHead>City</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {importedContacts.map((contact) => (
                      <TableRow key={contact.id}>
                        <TableCell className="font-medium">{contact.name}</TableCell>
                        <TableCell>{contact.email}</TableCell>
                        <TableCell>{contact.phone || 'N/A'}</TableCell>
                        <TableCell>{contact.company || 'N/A'}</TableCell>
                        <TableCell>{contact.city || 'N/A'}</TableCell>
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

export default PracticeImportPage;

    