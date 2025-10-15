import { Logo } from "@/components/Logo";
import { Input } from "@/components/ui/input";
import { Search, User } from "lucide-react";

const SabhaNavbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200 px-6 py-4 shadow-md">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Logo size="sm" />
          <h1 className="text-xl font-bold text-gray-900">
            Gram Sabha Portal
          </h1>
        </div>

        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              type="text"
              placeholder="Search applications..."
              className="pl-10 w-64 bg-gray-50 border-gray-200 focus:bg-white transition-colors"
            />
          </div>

          <div className="flex items-center space-x-2">
            <User className="h-5 w-5 text-gray-600" />
            <span className="text-sm text-gray-700 font-medium">Gram Sabha Member</span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default SabhaNavbar;