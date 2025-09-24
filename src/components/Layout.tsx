import React from 'react';
import { Leaf, Menu, User, Bell, Search } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';

interface LayoutProps {
  children: React.ReactNode;
  showNav?: boolean;
  onNavigate?: (section: string) => void;
}

export function Layout({ children, showNav = true, onNavigate }: LayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      {showNav && <Navigation onNavigate={onNavigate} />}
      <main className={showNav ? "pt-16" : ""}>{children}</main>
    </div>
  );
}

function Navigation({ onNavigate }: { onNavigate?: (section: string) => void }) {
  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-b border-border z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-8">
            <button 
              onClick={() => onNavigate?.('landing')} 
              className="flex items-center space-x-2 hover:opacity-80 transition-opacity"
            >
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-semibold text-primary">GreenLedger</span>
            </button>
            
            <div className="hidden md:flex items-center space-x-6">
              <button 
                onClick={() => onNavigate?.('dashboard')} 
                className="text-foreground/80 hover:text-primary transition-colors"
              >
                Dashboard
              </button>
              <button 
                onClick={() => onNavigate?.('leaderboard')} 
                className="text-foreground/80 hover:text-primary transition-colors"
              >
                Leaderboard
              </button>
              <button 
                onClick={() => onNavigate?.('challenges')} 
                className="text-foreground/80 hover:text-primary transition-colors"
              >
                Challenges
              </button>
              <button 
                onClick={() => onNavigate?.('resources')} 
                className="text-foreground/80 hover:text-primary transition-colors"
              >
                Resources
              </button>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="hidden md:flex items-center space-x-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input 
                  placeholder="Search..." 
                  className="pl-10 w-64 bg-muted/50 border-0 focus:bg-white"
                />
              </div>
            </div>
            
            <Button variant="ghost" size="sm" className="relative">
              <Bell className="w-5 h-5" />
              <Badge className="absolute -top-1 -right-1 w-4 h-4 p-0 flex items-center justify-center bg-destructive">
                3
              </Badge>
            </Button>

            <Avatar>
              <AvatarImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face" />
              <AvatarFallback>
                <User className="w-4 h-4" />
              </AvatarFallback>
            </Avatar>

            <Button variant="ghost" size="sm" className="md:hidden">
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}