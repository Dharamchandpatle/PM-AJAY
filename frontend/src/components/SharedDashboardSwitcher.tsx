/**
 * Shared Dashboard Switcher Component
 * Allows users to navigate between different dashboards they have access to
 */

import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { useAuth } from '@/contexts/AuthContext';
import { useDashboard } from '@/contexts/DashboardContext';
import { ChevronDown, Settings, Shield, User, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const dashboardOptions = [
  {
    role: 'citizen',
    label: 'Citizen Dashboard',
    icon: User,
    path: '/citizen/dashboard',
    description: 'Access your beneficiary services',
  },
  {
    role: 'officer',
    label: 'Field Officer Dashboard',
    icon: Shield,
    path: '/officer/dashboard',
    description: 'Manage field operations',
  },
  {
    role: 'sabha',
    label: 'Gram Sabha Dashboard',
    icon: Users,
    path: '/sabha/dashboard',
    description: 'Oversee local governance',
  },
  {
    role: 'admin',
    label: 'Admin Dashboard',
    icon: Settings,
    path: '/admin/dashboard',
    description: 'System administration',
  },
];

export function SharedDashboardSwitcher() {
  const { user, hasRole } = useAuth();
  const { navigateToDashboard } = useDashboard();
  const navigate = useNavigate();

  // Get available dashboards for the current user
  const availableDashboards = dashboardOptions.filter(option => {
    // Citizens can only access citizen dashboard
    if (user?.role === 'citizen') return option.role === 'citizen';
    // Officers can access officer and citizen dashboards
    if (user?.role === 'officer') return ['officer', 'citizen'].includes(option.role);
    // Sabha members can access sabha and citizen dashboards
    if (user?.role === 'sabha') return ['sabha', 'citizen'].includes(option.role);
    // Admins can access all dashboards
    if (user?.role === 'admin') return true;
    return false;
  });

  const currentDashboard = dashboardOptions.find(option => option.role === user?.role);

  if (availableDashboards.length <= 1) {
    return null; // Don't show switcher if only one dashboard available
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="flex items-center space-x-2">
          {currentDashboard && (
            <>
              <currentDashboard.icon className="h-4 w-4" />
              <span className="hidden sm:inline">{currentDashboard.label}</span>
              <ChevronDown className="h-4 w-4" />
            </>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64">
        {availableDashboards.map((dashboard) => {
          const Icon = dashboard.icon;
          const isCurrent = dashboard.role === user?.role;

          return (
            <DropdownMenuItem
              key={dashboard.role}
              onClick={() => {
                if (!isCurrent) {
                  navigateToDashboard(dashboard.role);
                }
              }}
              className={`flex items-start space-x-3 p-3 ${
                isCurrent ? 'bg-gray-50' : 'cursor-pointer'
              }`}
              disabled={isCurrent}
            >
              <Icon className="h-5 w-5 mt-0.5 text-gray-500" />
              <div className="flex-1">
                <div className="font-medium text-sm">{dashboard.label}</div>
                <div className="text-xs text-gray-500 mt-1">
                  {dashboard.description}
                </div>
                {isCurrent && (
                  <div className="text-xs text-blue-600 font-medium mt-1">
                    Current Dashboard
                  </div>
                )}
              </div>
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}