import SabhaNavbar from "@/components/SabhaNavbar";
import SabhaSidebar from "@/components/SabhaSidebar";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";

const SabhaLayout = () => {
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    const syncSidebar = () => {
      if (window.innerWidth >= 1024) {
        setIsSidebarOpen(true);
      } else {
        setIsSidebarOpen(false);
      }
    };
    syncSidebar();
    window.addEventListener("resize", syncSidebar);
    return () => window.removeEventListener("resize", syncSidebar);
  }, []);

  useEffect(() => {
    if (window.innerWidth < 1024) {
      setIsSidebarOpen(false);
    }
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-gray-50">
      <SabhaSidebar />
      <div className={cn("flex min-h-screen flex-1 flex-col", "lg:ml-64")}>
        <SabhaNavbar />
        <main className="flex-1 pt-20">
          <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-8 lg:px-10">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};export default SabhaLayout;