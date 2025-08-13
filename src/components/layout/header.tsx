"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Coffee, Palette, CalendarHeart, Users, MessageSquare, UserCircle, Menu } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Logo } from '../logo';

const navLinks = [
  { href: '/exhibition', label: 'Exhibition', icon: <Palette className="w-4 h-4" /> },
  { href: '/events', label: 'Events', icon: <CalendarHeart className="w-4 h-4" /> },
  { href: '/community', label: 'Community', icon: <Users className="w-4 h-4" /> },
  { href: '/messages', label: 'Messages', icon: <MessageSquare className="w-4 h-4" /> },
];

export function Header() {
  const pathname = usePathname();

  const renderNavLinks = (isMobile = false) => (
    navLinks.map(({ href, label, icon }) => (
      <Button
        key={href}
        asChild
        variant="ghost"
        className={cn(
          'justify-start gap-2',
          pathname === href
            ? 'bg-accent text-accent-foreground'
            : '',
          isMobile ? 'w-full text-lg p-6' : ''
        )}
      >
        <Link href={href}>
          {icon}
          {label}
        </Link>
      </Button>
    ))
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Logo />
          </Link>
        </div>
        
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-full max-w-sm p-4">
              <div className="flex flex-col space-y-4">
                <Link href="/" className="mb-4">
                   <Logo />
                </Link>
                {renderNavLinks(true)}
              </div>
            </SheetContent>
          </Sheet>
        </div>

        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
           <nav className="hidden md:flex gap-2">
              {renderNavLinks()}
           </nav>
          <Button asChild variant="ghost" size="icon">
            <Link href="/profile">
              <UserCircle className="h-6 w-6" />
              <span className="sr-only">Profile</span>
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
