"use client";

import React, { useState } from 'react';
import AppHeader from './app-header';
import AppSidebar from './app-sidebar';
import { Sheet, SheetContent } from '@/components/ui/sheet';

interface AppLayoutProps {
  children: React.ReactNode;
}

const AppLayout = ({ children }: AppLayoutProps) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <AppHeader onMenuToggle={toggleMobileMenu} />
      <div className="flex flex-1">
        {/* Desktop Sidebar */}
        <AppSidebar className="hidden md:block" />
        
        {/* Mobile Sidebar (Sheet) */}
        <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
          <SheetContent side="left" className="p-0 w-72"> {/* Adjust width as needed */}
            <AppSidebar closeMobileMenu={closeMobileMenu} />
          </SheetContent>
        </Sheet>
        
        <main className="flex-1 p-6 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

export default AppLayout;
