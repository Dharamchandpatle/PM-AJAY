import CitizenBreadcrumb from '@/components/CitizenBreadcrumb';
import CitizenNavbar from '@/components/CitizenNavbar';
import CitizenSidebar from '@/components/CitizenSidebar';
import { useEffect, useState } from 'react';
import { Outlet } from 'react-router-dom';

const CitizenDashboardLayout = () => {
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

  const handleSidebarToggle = (collapsed: boolean) => {
    setSidebarCollapsed(collapsed);
  };

  return (
    <div className="min-h-screen bg-white">
      <CitizenNavbar />
      <div className="flex pt-20 min-h-[calc(100vh-5rem)]">
        <CitizenSidebar onToggle={handleSidebarToggle} />
        <main className={`
          flex-1 transition-all duration-300 ease-in-out
          ${isMobile ? 'ml-0 pl-4 pr-4' : sidebarCollapsed ? 'ml-16 pl-4 pr-4' : 'ml-64 pl-6 pr-6'}
          pt-4 pb-6
        `}>
          <div className="max-w-7xl mx-auto">
            <div className="bg-white border border-green-100 rounded-xl shadow-md p-6">
              <CitizenBreadcrumb />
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

export default CitizenDashboardLayout;