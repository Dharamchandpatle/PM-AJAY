import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import useOfficerAuth from "@/hooks/useOfficerAuth";
import { cn } from "@/lib/utils";
import {
    BarChart3,
    FileText,
    LayoutDashboard,
    LogOut,
    Settings,
    UserCircle,
    Users
} from "lucide-react";
import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const sidebarItems = [
  {
    title: 'Dashboard',
    href: '/officer/dashboard',
    icon: LayoutDashboard,
    description: 'Overview & Stats'
  },
  {
    title: 'Beneficiaries',
    href: '/officer/beneficiaries',
    icon: Users,
    description: 'Manage Verifications'
  },
  {
    title: 'Applications',
    href: '/officer/applications',
    icon: FileText,
    description: 'Review Applications'
  },
  {
    title: 'Reports',
    href: '/officer/reports',
    icon: BarChart3,
    description: 'Analytics & Reports'
  },
  {
    title: 'Profile',
    href: '/officer/profile',
    icon: UserCircle,
    description: 'Personal Information'
  },
  {
    title: 'Settings',
    href: '/officer/settings',
    icon: Settings,
    description: 'Preferences'
  },
];

interface OfficerSidebarProps {
  className?: string;
  onToggle?: (collapsed: boolean) => void;
}

export const OfficerSidebar: React.FC<OfficerSidebarProps> = ({ className, onToggle }) => {
  const location = useLocation();
  const { logout, officer } = useOfficerAuth();
  const [collapsed, setCollapsed] = useState(false);

  const handleToggle = () => {
    const newCollapsed = !collapsed;
    setCollapsed(newCollapsed);
    onToggle?.(newCollapsed);
  };

  const handleLogout = () => {
    logout();
  };

  return (
    <div className={cn(
      "flex h-full flex-col bg-white border-r border-gray-200 shadow-md rounded-r-xl transition-all duration-300",
      collapsed ? "w-16" : "w-64",
      className
    )}>
      {/* Logo/Brand */}
      <div className="flex h-20 items-center justify-between border-b border-gray-200 px-6 bg-white">
        <div className="flex items-center space-x-3">
          <Link to="/" className="group">
            <Logo size="sm" showText={!collapsed} className="group-hover:scale-105 transition-transform duration-200" />
          </Link>
          {!collapsed && (
            <div className="flex flex-col">
              <span className="text-lg font-bold text-gray-900">Field Officer</span>
              <span className="text-xs text-gray-600 font-medium">Portal</span>
            </div>
          )}
        </div>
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
        {!collapsed && (
          <div className="mb-3">
            <div className="text-xs text-gray-600 text-center">
              <p className="font-medium">Signed in as</p>
              <p className="font-semibold text-[#1B7431] truncate">{officer?.name ?? "Officer"}</p>
            </div>
          </div>
        )}
        <Button
          variant="outline"
          size="sm"
          onClick={handleLogout}
          className={cn(
            "w-full border-[#1B7431] text-[#1B7431] hover:bg-[#1B7431] hover:text-white transition-colors duration-200",
            collapsed ? "px-2" : "gap-2"
          )}
        >
          <LogOut className="h-4 w-4" />
          {!collapsed && "Logout"}
        </Button>
      </div>
    </div>
  );
};

export default OfficerSidebar;
