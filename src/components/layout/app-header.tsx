import Link from 'next/link';
import { APP_TITLE, LOGO_SVG } from '@/lib/constants';
import { Button } from '@/components/ui/button';
import { Menu } from 'lucide-react';

interface AppHeaderProps {
  onMenuToggle: () => void;
}

const AppHeader = ({ onMenuToggle }: AppHeaderProps) => {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-card shadow-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="md:hidden mr-2" onClick={onMenuToggle} aria-label="Open menu">
            <Menu className="h-6 w-6" />
          </Button>
          <Link href="/" className="flex items-center gap-2">
            <div dangerouslySetInnerHTML={{ __html: LOGO_SVG }} />
            <h1 className="text-2xl font-bold text-primary font-headline">{APP_TITLE}</h1>
          </Link>
        </div>
        {/* Add any other header elements here, like user profile, theme toggle, etc. */}
      </div>
    </header>
  );
};

export default AppHeader;
