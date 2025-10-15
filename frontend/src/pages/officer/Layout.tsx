import OfficerNavbar from "@/components/OfficerNavbar";
import OfficerSidebar from "@/components/OfficerSidebar";
import useOfficerAuth from "@/hooks/useOfficerAuth";
import { useEffect, useState } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";

const OfficerLayout = () => {
  const { isAuthenticated, loading } = useOfficerAuth();
  const location = useLocation();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
      if (window.innerWidth < 1024) {
        setSidebarCollapsed(true);
      }
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (window.innerWidth < 1024) {
      setSidebarCollapsed(false);
    }
  }, [location.pathname]);

  const handleSidebarToggle = (collapsed: boolean) => {
    setSidebarCollapsed(collapsed);
  };

  if (loading && !isAuthenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#1B7431] mx-auto mb-4"></div>
          <p className="text-sm text-gray-600">Checking officer session…</p>
        </div>
      </div>
    );
  }

  if (!loading && !isAuthenticated) {
    return <Navigate to="/officer/login" replace />;
  }

  return (
    <div className="min-h-screen bg-white">
      <OfficerNavbar onToggleSidebar={() => setSidebarCollapsed(prev => !prev)} />
      <div className="flex pt-20 min-h-[calc(100vh-5rem)]">
        <OfficerSidebar onToggle={handleSidebarToggle} />
        <main className={`
          flex-1 transition-all duration-300 ease-in-out
          ${isMobile ? 'ml-0 pl-4 pr-4' : sidebarCollapsed ? 'ml-16 pl-4 pr-4' : 'ml-64 pl-6 pr-6'}
          pt-4 pb-6
        `}>
          <div className="max-w-7xl mx-auto">
            <div className="bg-white border border-green-100 rounded-xl shadow-md p-6">
              <div className="mt-4">
                <Outlet />
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default OfficerLayout;
