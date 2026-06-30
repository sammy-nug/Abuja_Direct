import { ReactNode } from 'react';
import { Button } from './ui/button';
import { Home, Map as MapIcon, BookOpen, BarChart2, Bell, User } from 'lucide-react';

interface LayoutProps {
  children: ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Layout = ({ children, activeTab, setActiveTab }: LayoutProps) => {
  return (
    <div className="flex flex-col min-h-screen bg-background pb-20 md:pb-0">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2 font-bold text-xl tracking-tight text-primary">
            <div className="bg-primary text-primary-foreground p-1 rounded">AD</div>
            <span>AbujaDirect</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium">
            <button 
              onClick={() => setActiveTab('home')}
              className={`hover:text-primary transition-colors ${activeTab === 'home' ? 'text-primary' : 'text-muted-foreground'}`}
            >
              Home
            </button>
            <button 
              onClick={() => setActiveTab('directory')}
              className={`hover:text-primary transition-colors ${activeTab === 'directory' ? 'text-primary' : 'text-muted-foreground'}`}
            >
              Directory
            </button>
            <button 
              onClick={() => setActiveTab('dashboard')}
              className={`hover:text-primary transition-colors ${activeTab === 'dashboard' ? 'text-primary' : 'text-muted-foreground'}`}
            >
              Transparency
            </button>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon">
              <Bell className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon">
              <User className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-6 max-w-5xl">
        {children}
      </main>

      {/* Bottom Mobile Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-background border-t px-6 py-3 flex justify-between items-center shadow-[0_-2px_10px_rgba(0,0,0,0.05)]">
        <button 
          onClick={() => setActiveTab('home')}
          className={`flex flex-col items-center gap-1 ${activeTab === 'home' ? 'text-primary' : 'text-muted-foreground'}`}
        >
          <Home className="w-6 h-6" />
          <span className="text-[10px]">Home</span>
        </button>
        <button 
          onClick={() => setActiveTab('directory')}
          className={`flex flex-col items-center gap-1 ${activeTab === 'directory' ? 'text-primary' : 'text-muted-foreground'}`}
        >
          <BookOpen className="w-6 h-6" />
          <span className="text-[10px]">Directory</span>
        </button>
        <button 
          onClick={() => setActiveTab('dashboard')}
          className={`flex flex-col items-center gap-1 ${activeTab === 'dashboard' ? 'text-primary' : 'text-muted-foreground'}`}
        >
          <BarChart2 className="w-6 h-6" />
          <span className="text-[10px]">Stats</span>
        </button>
      </nav>

      <footer className="hidden md:block py-6 border-t">
        <div className="container px-4 text-center text-sm text-muted-foreground">
          <p>© 2024 AbujaDirect. Supporting Gwarinpa and the Federal Capital Territory.</p>
          <p className="mt-1">Powered by Civic-Tech Innovation Abuja.</p>
        </div>
      </footer>
    </div>
  );
};
