import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { AppProvider } from '@/context/app-context';
import { PasscodeProvider } from '@/context/passcode-context'; // Import PasscodeProvider
import LockScreen from '@/components/lock-screen'; // Import LockScreen
import { ThemeProvider } from "next-themes";
import { APP_TITLE } from '@/lib/constants';

export const metadata: Metadata = {
  title: APP_TITLE,
  description: 'Learn HubSpot basics with an interactive trainer.',
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <AppProvider>
            <PasscodeProvider>
              <LockScreen>
                {children}
                <Toaster />
              </LockScreen>
            </PasscodeProvider>
          </AppProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
