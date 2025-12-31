'use client';

import { GraduationCap, Search, Bell, User, Menu, Sun, Moon } from 'lucide-react';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from 'next-themes';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <header className="bg-card border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="bg-primary text-primary-foreground p-2 rounded-lg">
              <GraduationCap className="size-6" />
            </div>
            <div>
              <h1 className="text-foreground">EconHub</h1>
              <p className="text-xs text-muted-foreground">Student Learning Center</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <Link
              href="/"
              className={`transition-colors ${
                isActive('/') ? 'text-primary' : 'text-muted-foreground hover:text-primary'
              }`}
            >
              Dashboard
            </Link>
            <Link
              href="/courses"
              className={`transition-colors ${
                isActive('/courses') ? 'text-primary' : 'text-muted-foreground hover:text-primary'
              }`}
            >
              Courses
            </Link>
            <Link
              href="/resources"
              className={`transition-colors ${
                isActive('/resources') ? 'text-primary' : 'text-muted-foreground hover:text-primary'
              }`}
            >
              Resources
            </Link>
            <Link
              href="/community"
              className={`transition-colors ${
                isActive('/community') ? 'text-primary' : 'text-muted-foreground hover:text-primary'
              }`}
            >
              Community
            </Link>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            <button className="hidden sm:flex items-center gap-2 px-4 py-2 bg-muted rounded-lg hover:bg-accent transition-colors">
              <Search className="size-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Search...</span>
            </button>
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="relative p-3 hover:bg-muted rounded-lg transition-colors flex items-center justify-center w-11 h-11"
            >
              <Sun className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-5 text-muted-foreground rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-5 text-muted-foreground rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              <span className="sr-only">Toggle theme</span>
            </button>
            <button className="p-3 hover:bg-muted rounded-lg transition-colors relative flex items-center justify-center w-11 h-11">
              <Bell className="size-5 text-muted-foreground" />
              <span className="absolute top-1 right-1 size-2 bg-destructive rounded-full"></span>
            </button>
            <button className="p-3 hover:bg-muted rounded-lg transition-colors flex items-center justify-center w-11 h-11">
              <User className="size-5 text-muted-foreground" />
            </button>
            <button
              className="md:hidden p-2 hover:bg-muted rounded-lg transition-colors flex items-center justify-center"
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
              <Link
                href="/"
                className={`py-2 transition-colors ${
                  isActive('/') ? 'text-primary' : 'text-muted-foreground hover:text-primary'
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                Dashboard
              </Link>
              <Link
                href="/courses"
                className={`py-2 transition-colors ${
                  isActive('/courses') ? 'text-primary' : 'text-muted-foreground hover:text-primary'
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                Courses
              </Link>
              <Link
                href="/resources"
                className={`py-2 transition-colors ${
                  isActive('/resources') ? 'text-primary' : 'text-muted-foreground hover:text-primary'
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                Resources
              </Link>
              <Link
                href="/community"
                className={`py-2 transition-colors ${
                  isActive('/community') ? 'text-primary' : 'text-muted-foreground hover:text-primary'
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                Community
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
