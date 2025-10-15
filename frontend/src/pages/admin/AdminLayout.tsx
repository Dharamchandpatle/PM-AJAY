import AdminNavbar from "@/components/AdminNavbar";
import AdminSidebar from "@/components/AdminSidebar";
import { AdminProvider } from "@/contexts/AdminContext";
import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";

const AdminLayout = () => {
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
    <AdminProvider>
      <div className="min-h-screen bg-background">
        <AdminNavbar />
        <div className="flex pt-16">
          <AdminSidebar onToggle={handleSidebarToggle} />
          <main className={`
            flex-1 p-4 md:p-8 transition-all duration-300
            ${isMobile ? 'ml-0' : sidebarCollapsed ? 'ml-16' : 'ml-64'}
          `}>
            <Outlet />
          </main>
        </div>
      </div>
    </AdminProvider>
  );
};

export default AdminLayout;