import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AdminProvider } from "@/contexts/AdminContext";
import { AuthProvider } from "@/contexts/AuthContext";
import { CitizenProvider } from "@/contexts/CitizenContext";
import { DashboardProvider } from "@/contexts/DashboardContext";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { OfficerProvider } from "@/contexts/OfficerContext";
import { SabhaProvider } from "@/contexts/SabhaContext";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

// Public pages
import About from "./pages/About";
import Contact from "./pages/Contact";
import Features from "./pages/Features";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Process from "./pages/Process";
import Register from "./pages/Register";

// Citizen pages
import CitizenDashboard from "./pages/citizen/CitizenDashboard";
import CitizenDashboardLayout from "./pages/citizen/CitizenDashboardLayout";
import CitizenProfile from "./pages/citizen/CitizenProfile";
import EligibleSchemes from "./pages/citizen/EligibleSchemes";
import Feedback from "./pages/citizen/Feedback";
import MyApplications from "./pages/citizen/MyApplications";
import CitizenNotifications from "./pages/citizen/Notifications";

import NotFound from "./pages/NotFound";
import OfficerApplications from "./pages/officer/Applications";
import OfficerBeneficiaries from "./pages/officer/Beneficiaries";
import OfficerDashboard from "./pages/officer/Dashboard";
import OfficerLayout from "./pages/officer/Layout";
import OfficerProfile from "./pages/officer/Profile";
import OfficerReports from "./pages/officer/Reports";
import OfficerSettings from "./pages/officer/Settings";

// Sabha pages
import SabhaApplications from "./pages/sabha/Applications";
import SabhaDashboard from "./pages/sabha/Dashboard";
import SabhaLayout from "./pages/sabha/Layout";
import SabhaMeetings from "./pages/sabha/Meetings";
import SabhaProfile from "./pages/sabha/Profile";
import SabhaReports from "./pages/sabha/Reports";
import SabhaSettings from "./pages/sabha/Settings";
import SabhaVerification from "./pages/sabha/Verification";

// Admin pages
import AdminLayout from "./pages/admin/AdminLayout";
import Beneficiaries from "./pages/admin/Beneficiaries";
import Dashboard from "./pages/admin/Dashboard";
import GramSabha from "./pages/admin/GramSabha";
import AdminLogin from "./pages/admin/Login";
import Notifications from "./pages/admin/Notifications";
import Officers from "./pages/admin/Officers";
import Profile from "./pages/admin/Profile";
import Reports from "./pages/admin/Reports";
import Schemes from "./pages/admin/Schemes";
import Settings from "./pages/admin/Settings";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <LanguageProvider>
          <AuthProvider>
            <DashboardProvider>
              <CitizenProvider>
                <OfficerProvider>
                  <SabhaProvider>
                    <AdminProvider>
                <Routes>
            {/* Public routes */}
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/features" element={<Features />} />
            <Route path="/process" element={<Process />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Citizen routes */}
            <Route path="/citizen" element={
              // <ProtectedRoute allowedRoles={['citizen']}>
                <CitizenDashboardLayout />
              // </ProtectedRoute>
            }>
              <Route index element={<Navigate to="dashboard" replace />} />
              <Route path="dashboard" element={<CitizenDashboard />} />
              <Route path="profile" element={<CitizenProfile />} />
              <Route path="schemes" element={<EligibleSchemes />} />
              <Route path="applications" element={<MyApplications />} />
              <Route path="feedback" element={<Feedback />} />
              <Route path="notifications" element={<CitizenNotifications />} />
            </Route>

            {/* Officer routes */}
            <Route path="/officer" element={
              // <ProtectedRoute allowedRoles={['advocate']}>
                <OfficerLayout />
              // </ProtectedRoute>
            }>
              <Route index element={<Navigate to="dashboard" replace />} />
              <Route path="dashboard" element={<OfficerDashboard />} />
              <Route path="beneficiaries" element={<OfficerBeneficiaries />} />
              <Route path="applications" element={<OfficerApplications />} />
              <Route path="reports" element={<OfficerReports />} />
              <Route path="profile" element={<OfficerProfile />} />
              <Route path="settings" element={<OfficerSettings />} />
            </Route>

            {/* Sabha routes */}
            <Route path="/sabha" element={<SabhaLayout />}>
              <Route index element={<Navigate to="dashboard" replace />} />
              <Route path="dashboard" element={<SabhaDashboard />} />
              <Route path="applications" element={<SabhaApplications />} />
              <Route path="verification" element={<SabhaVerification />} />
              <Route path="reports" element={<SabhaReports />} />
              <Route path="meetings" element={<SabhaMeetings />} />
              <Route path="profile" element={<SabhaProfile />} />
              <Route path="settings" element={<SabhaSettings />} />
            </Route>

            {/* Advocate routes - Placeholder for now */}
            <Route
              path="/advocate/dashboard"
              element={
                // <ProtectedRoute allowedRoles={['advocate']}>
                  <div className="flex min-h-screen items-center justify-center">
                    <div className="text-center">
                      <h1 className="mb-4 font-heading text-3xl font-bold">Advocate Dashboard</h1>
                      <p className="text-muted-foreground">Coming soon...</p>
                    </div>
                  </div>
                // </ProtectedRoute>
              }
            />

            {/* Admin routes */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<Navigate to="dashboard" replace />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="beneficiaries" element={<Beneficiaries />} />
              <Route path="officers" element={<Officers />} />
              <Route path="gram-sabha" element={<GramSabha />} />
              <Route path="schemes" element={<Schemes />} />
              <Route path="reports" element={<Reports />} />
              <Route path="notifications" element={<Notifications />} />
              <Route path="profile" element={<Profile />} />
              <Route path="settings" element={<Settings />} />
            </Route>

            {/* Health check route */}
            <Route path="/health" element={
              <div className="flex min-h-screen items-center justify-center">
                <div className="text-center">
                  <h1 className="font-heading text-2xl font-bold text-green-600">✅ Service Healthy</h1>
                  <p className="text-muted-foreground mt-2">
                    GIA Beneficiary System - {new Date().toISOString()}
                  </p>
                  <div className="mt-4 text-sm text-muted-foreground">
                    <p>Status: OK</p>
                    <p>Version: {import.meta.env.VITE_APP_VERSION || '1.0.0'}</p>
                    <p>Environment: {import.meta.env.VITE_APP_ENV || 'development'}</p>
                  </div>
                </div>
              </div>
            } />

            {/* Catch-all */}
            <Route path="*" element={<NotFound />} />
              </Routes>
                </AdminProvider>
              </SabhaProvider>
            </OfficerProvider>
            </CitizenProvider>
            </DashboardProvider>
          </AuthProvider>
        </LanguageProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
