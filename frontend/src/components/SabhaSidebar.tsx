import { Logo } from "@/components/Logo";
import { cn } from "@/lib/utils";
import {
    BarChart3,
    Calendar,
    CheckCircle,
    FileText,
    PieChart,
    Settings,
    User
} from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const navigation = [
  { name: "Dashboard", href: "/sabha/dashboard", icon: BarChart3 },
  { name: "Applications", href: "/sabha/applications", icon: FileText },
  { name: "Verification", href: "/sabha/verification", icon: CheckCircle },
  { name: "Reports", href: "/sabha/reports", icon: PieChart },
  { name: "Meetings", href: "/sabha/meetings", icon: Calendar },
  { name: "Profile", href: "/sabha/profile", icon: User },
  { name: "Settings", href: "/sabha/settings", icon: Settings },
];

const SabhaSidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const location = useLocation();

  return (
    <>
      <div className={cn(
        "fixed left-0 top-16 h-[calc(100vh-4rem)] bg-white border-r border-gray-200 shadow-md rounded-r-xl transition-all duration-300 z-40",
        isCollapsed ? "w-16" : "w-64"
      )}>
        <div className="flex flex-col h-full">
          {/* Logo/Brand */}
          <div className="flex h-20 items-center justify-between border-b border-gray-200 px-6 bg-white">
            <div className="flex items-center space-x-3">
              <Link to="/" className="group">
                <Logo size="sm" showText={!isCollapsed} className="group-hover:scale-105 transition-transform duration-200" />
              </Link>
              {!isCollapsed && (
                <div className="flex flex-col">
                  <span className="text-lg font-bold text-gray-900">Gram Sabha</span>
                  <span className="text-xs text-gray-600 font-medium">Portal</span>
                </div>
              )}
            </div>
          </div>

          <nav className="flex-1 px-4 py-6 space-y-2">
            {navigation.map((item) => {
              const isActive = location.pathname === item.href;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={cn(
                    "group flex items-center space-x-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors duration-300 ease-in-out shadow-sm",
                    isActive
                      ? "bg-[#F7B500] text-[#1B7431] shadow-md"
                      : "bg-[#1B7431] text-white hover:bg-[#F7B500] hover:text-[#1B7431]"
                  )}
                >
                  <div className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-lg transition-colors duration-300 ease-in-out",
                    isActive
                      ? "bg-[#1B7431]/20"
                      : "bg-white/20 group-hover:bg-[#1B7431]/20"
                  )}>
                    <item.icon className={cn(
                      "h-4 w-4 transition-colors duration-300 ease-in-out",
                      isActive ? "text-[#1B7431]" : "text-white group-hover:text-[#1B7431]"
                    )} />
                  </div>
                  {!isCollapsed && (
                    <span className={cn(
                      "font-medium truncate transition-colors duration-300 ease-in-out",
                      isActive ? "text-[#1B7431]" : "text-white group-hover:text-[#1B7431]"
                    )}>
                      {item.name}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Mobile overlay */}
      {!isCollapsed && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden" onClick={() => setIsCollapsed(true)} />
      )}
    </>
  );
};

export default SabhaSidebar;