import { GraduationCap, Search, Bell, User, Menu } from 'lucide-react';
import { useState } from 'react';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-card border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="bg-primary text-primary-foreground p-2 rounded-lg">
              <GraduationCap className="size-6" />
            </div>
            <div>
              <h1 className="text-foreground">EconHub</h1>
              <p className="text-xs text-muted-foreground">Student Learning Center</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <a href="#" className="text-foreground hover:text-primary transition-colors">
              Dashboard
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              Courses
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              Resources
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              Community
            </a>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            <button className="hidden sm:flex items-center gap-2 px-4 py-2 bg-muted rounded-lg hover:bg-accent transition-colors">
              <Search className="size-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Search...</span>
            </button>
            <button className="p-2 hover:bg-muted rounded-lg transition-colors relative">
              <Bell className="size-5 text-muted-foreground" />
              <span className="absolute top-1 right-1 size-2 bg-destructive rounded-full"></span>
            </button>
            <button className="p-2 hover:bg-muted rounded-lg transition-colors">
              <User className="size-5 text-muted-foreground" />
            </button>
            <button 
              className="md:hidden p-2 hover:bg-muted rounded-lg transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <Menu className="size-5 text-muted-foreground" />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <nav className="flex flex-col gap-3">
              <a href="#" className="text-foreground hover:text-primary transition-colors py-2">
                Dashboard
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors py-2">
                Courses
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors py-2">
                Resources
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors py-2">
                Community
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
