import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import useOfficerAuth from "@/hooks/useOfficerAuth";
import {
    Bell,
    LogOut,
    Menu,
    RefreshCcw,
    Search,
    Settings,
    User
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

interface OfficerNavbarProps {
  onToggleSidebar: () => void;
}

const OfficerNavbar = ({ onToggleSidebar }: OfficerNavbarProps) => {
  const { officer, refresh, loading, logout } = useOfficerAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/officer/login');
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
          size="sm"
          className="lg:hidden mr-2 h-10 w-10 p-0 hover:bg-green-50"
          onClick={onToggleSidebar}
        >
          <Menu className="h-5 w-5 text-gray-600" />
        </Button>

        {/* Logo/Brand */}
        <Link to="/officer/dashboard" className="flex items-center space-x-3 mr-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1B7431] text-white shadow-lg">
            <User className="h-6 w-6" />
          </div>
          <div className="hidden sm:flex flex-col">
            <span className="text-lg font-bold text-gray-900">Field Officer Portal</span>
            <span className="text-xs text-gray-600 font-medium">Government of India</span>
          </div>
        </Link>

        {/* Search */}
        <div className="flex-1 max-w-md mx-6 hidden md:block">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search beneficiaries, applications, reports..."
              className="pl-10 pr-4 py-2 w-full border-gray-200 focus:border-[#1B7431] focus:ring-[#1B7431]"
            />
          </div>
        </div>

        {/* Right side */}
        <div className="flex items-center space-x-4">
          {/* Sync Button */}
          <Button
            variant="outline"
            size="sm"
            onClick={refresh}
            disabled={loading}
            className="hidden sm:flex gap-2 border-[#1B7431] text-[#1B7431] hover:bg-[#1B7431] hover:text-white transition-colors duration-200"
          >
            <RefreshCcw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
            Sync
          </Button>

          {/* Notifications */}
          <Button variant="ghost" size="sm" className="relative h-10 w-10 p-0 hover:bg-green-50">
            <Bell className="h-5 w-5 text-gray-600" />
            <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-[#F7B500] text-[#1B7431] text-xs font-bold">
              3
            </Badge>
          </Button>

          {/* User Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-10 w-10 rounded-full p-0 hover:bg-green-50">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={officer?.avatarUrl} alt={officer?.name} />
                  <AvatarFallback className="bg-[#1B7431] text-white">
                    {officer?.name ? getInitials(officer.name) : "FO"}
                  </AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end" forceMount>
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium leading-none">{officer?.name ?? "Field Officer"}</p>
                  <p className="text-xs leading-none text-muted-foreground">
                    {officer?.email ?? "officer@gov.in"}
                  </p>
                  <p className="text-xs leading-none text-muted-foreground">
                    {officer?.district ?? "District"}
                  </p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link to="/officer/profile" className="cursor-pointer">
                  <User className="mr-2 h-4 w-4" />
                  <span>Profile</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/officer/settings" className="cursor-pointer">
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Settings</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleLogout} className="cursor-pointer text-red-600 focus:text-red-600">
                <LogOut className="mr-2 h-4 w-4" />
                <span>Log out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
};

export default OfficerNavbar;
