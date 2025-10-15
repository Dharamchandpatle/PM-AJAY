import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { useCitizen } from '@/contexts/CitizenContext';
import {
    Bell,
    LogOut,
    Menu,
    Search,
    Settings,
    User
} from 'lucide-react';
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

interface CitizenNavbarProps {
  onMenuClick?: () => void;
}

export const CitizenNavbar: React.FC<CitizenNavbarProps> = ({ onMenuClick }) => {
  const { citizen, logout } = useCitizen();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-yellow-100/50 bg-white/90 backdrop-blur-md supports-[backdrop-filter]:bg-white/80 shadow-sm">
      <div className="container flex h-20 items-center px-6">
        {/* Mobile menu button */}
        <Button
          variant="ghost"
          size="icon"
          className="mr-4 lg:hidden h-10 w-10 rounded-xl hover:bg-yellow-50"
          onClick={onMenuClick}
        >
          <Menu className="h-5 w-5 text-gray-700" />
          <span className="sr-only">Toggle menu</span>
        </Button>

        {/* Logo/Brand */}
        <div className="mr-8 flex items-center space-x-3">
          <Link to="/citizen/dashboard" className="flex items-center space-x-3 group">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-yellow-500 text-white shadow-lg group-hover:shadow-xl transition-all duration-200">
              <User className="h-5 w-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold text-gray-900">PM-AJAY</span>
              <span className="text-xs text-gray-600 font-medium">Citizen Portal</span>
            </div>
          </Link>
        </div>

        {/* Search */}
        <div className="flex flex-1 items-center justify-between space-x-4 md:justify-end">
          <div className="w-full flex-1 md:w-auto md:flex-none">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                type="search"
                placeholder="Search schemes, applications..."
                className="w-full rounded-xl bg-gray-50 border-gray-200 pl-10 pr-4 py-2 md:w-[320px] lg:w-[400px] focus:bg-white focus:border-yellow-300 transition-all duration-200"
              />
            </div>
          </div>

          <nav className="flex items-center space-x-3">
            {/* Notifications */}
            <Button variant="ghost" size="icon" className="relative h-10 w-10 rounded-xl hover:bg-yellow-50 transition-all duration-200">
              <Bell className="h-5 w-5 text-gray-700" />
              <Badge
                variant="destructive"
                className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 text-xs font-bold bg-gradient-to-r from-red-500 to-pink-500"
              >
                3
              </Badge>
              <span className="sr-only">Notifications</span>
            </Button>

            {/* User Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-10 w-10 rounded-xl hover:bg-yellow-50 transition-all duration-200">
                  <Avatar className="h-10 w-10 border-2 border-yellow-100">
                    <AvatarImage src="" alt={citizen?.name || 'User'} />
                    <AvatarFallback className="bg-yellow-500 text-white font-bold">
                      {citizen?.name ? getInitials(citizen.name) : 'U'}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-64 border-yellow-100/50 shadow-xl" align="end" forceMount>
                <DropdownMenuLabel className="font-normal p-4">
                  <div className="flex flex-col space-y-2">
                    <p className="text-base font-bold leading-none text-gray-900">
                      {citizen?.name || 'Citizen'}
                    </p>
                    <p className="text-sm leading-none text-gray-600">
                      Aadhaar: {citizen?.aadhaar ? `XXXX-XXXX-${citizen.aadhaar.slice(-4)}` : 'Not available'}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                      <span className="text-xs text-green-600 font-medium">Active</span>
                    </div>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-yellow-100/50" />
                <DropdownMenuItem onClick={() => navigate('/citizen/profile')} className="p-3 hover:bg-yellow-50">
                  <User className="mr-3 h-4 w-4 text-yellow-600" />
                  <span className="font-medium">Profile</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate('/citizen/settings')} className="p-3 hover:bg-yellow-50">
                  <Settings className="mr-3 h-4 w-4 text-yellow-600" />
                  <span className="font-medium">Settings</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator className="bg-yellow-100/50" />
                <DropdownMenuItem onClick={handleLogout} className="p-3 hover:bg-red-50 text-red-600">
                  <LogOut className="mr-3 h-4 w-4" />
                  <span className="font-medium">Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default CitizenNavbar;