import { Logo } from '@/components/Logo';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import {
    Bell,
    CheckCircle,
    FileText,
    Home,
    Menu,
    MessageSquare,
    User
} from 'lucide-react';
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const sidebarItems = [
  {
    title: 'Dashboard',
    href: '/citizen/dashboard',
    icon: Home,
    description: 'Overview & Stats'
  },
  {
    title: 'Eligible Schemes',
    href: '/citizen/schemes',
    icon: FileText,
    description: 'Available Programs'
  },
  {
    title: 'My Applications',
    href: '/citizen/applications',
    icon: CheckCircle,
    description: 'Application Status'
  },
  {
    title: 'Notifications',
    href: '/citizen/notifications',
    icon: Bell,
    description: 'Updates & Alerts'
  },
  {
    title: 'Profile',
    href: '/citizen/profile',
    icon: User,
    description: 'Personal Information'
  },
  {
    title: 'Feedback',
    href: '/citizen/feedback',
    icon: MessageSquare,
    description: 'Share Your Thoughts'
  },
];

interface CitizenSidebarProps {
  className?: string;
  onToggle?: (collapsed: boolean) => void;
}

export const CitizenSidebar: React.FC<CitizenSidebarProps> = ({ className, onToggle }) => {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  const handleToggle = () => {
    const newCollapsed = !collapsed;
    setCollapsed(newCollapsed);
    onToggle?.(newCollapsed);
  };

  const SidebarContent = () => (
    <div className="flex h-full flex-col bg-white border-r border-gray-200 shadow-md rounded-r-xl">
      {/* Logo/Brand */}
      <div className="flex h-20 items-center justify-between border-b border-gray-200 px-6 bg-white">
        <div className="flex items-center space-x-3">
          <Link to="/" className="group">
            <Logo size="sm" showText={!collapsed} className="group-hover:scale-105 transition-transform duration-200" />
          </Link>
          {!collapsed && (
            <div className="flex flex-col">
              <span className="text-lg font-bold text-gray-900">Citizen</span>
              <span className="text-xs text-gray-600 font-medium">Portal</span>
            </div>
          )}
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleToggle}
          className="hidden lg:flex h-8 w-8 p-0 hover:bg-green-50"
        >
          <Menu className="h-4 w-4 text-gray-600" />
        </Button>
      </div>

      {/* Navigation */}
      <ScrollArea className="flex-1 px-4 py-6">
        <nav className="space-y-2">
          {sidebarItems.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <Link
                key={item.href}
                to={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  'group flex items-center space-x-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors duration-300 ease-in-out shadow-sm',
                  isActive
                    ? 'bg-[#F7B500] text-[#1B7431] shadow-md'
                    : 'bg-[#1B7431] text-white hover:bg-[#F7B500] hover:text-[#1B7431]'
                )}
              >
                <div className={cn(
                  'flex h-8 w-8 items-center justify-center rounded-lg transition-colors duration-300 ease-in-out',
                  isActive
                    ? 'bg-[#1B7431]/20'
                    : 'bg-white/20 group-hover:bg-[#1B7431]/20'
                )}>
                  <item.icon className={cn(
                    'h-4 w-4 transition-colors duration-300 ease-in-out',
                    isActive ? 'text-[#1B7431]' : 'text-white group-hover:text-[#1B7431]'
                  )} />
                </div>
                {!collapsed && (
                  <div className="flex flex-col min-w-0 flex-1">
                    <span className={cn(
                      'font-medium truncate transition-colors duration-300 ease-in-out',
                      isActive ? 'text-[#1B7431]' : 'text-white group-hover:text-[#1B7431]'
                    )}>
                      {item.title}
                    </span>
                    <span className={cn(
                      'text-xs truncate transition-colors duration-300 ease-in-out',
                      isActive ? 'text-[#1B7431]/80' : 'text-white/80 group-hover:text-[#1B7431]/80'
                    )}>
                      {item.description}
                    </span>
                  </div>
                )}
              </Link>
            );
          })}
        </nav>
      </ScrollArea>

      {/* Footer */}
      <div className="border-t border-gray-200 p-4 bg-white/50">
        <div className="text-xs text-gray-600 text-center">
          <p className="font-medium">Digital Mechanism for</p>
          <p className="font-medium">Beneficiary Identification</p>
          <div className="mt-2 flex items-center justify-center space-x-1">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-green-600 font-medium">System Online</span>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <div className={cn(
        'hidden border-r border-gray-200 bg-white lg:block transition-all duration-300 shadow-md rounded-r-xl',
        collapsed ? 'w-16' : 'w-64',
        className
      )}>
        <SidebarContent />
      </div>

      {/* Mobile Sidebar */}
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden fixed top-4 left-4 z-40 h-10 w-10 rounded-xl bg-white/90 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-200"
          >
            <Menu className="h-5 w-5 text-gray-700" />
            <span className="sr-only">Toggle sidebar</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-72 p-0 border-r border-gray-200 shadow-md rounded-r-xl">
          <SidebarContent />
        </SheetContent>
      </Sheet>
    </>
  );
};

export default CitizenSidebar;