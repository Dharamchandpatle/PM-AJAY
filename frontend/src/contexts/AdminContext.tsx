import {
    defaultAdminSettings,
    mockAdminBeneficiaries,
    mockAdminGramSabhas,
    mockAdminNotifications,
    mockAdminOfficers,
    mockAdminProfile,
    mockAdminReports,
    mockAdminSchemes,
    type AdminBeneficiary,
    type AdminGramSabha,
    type AdminNotification,
    type AdminOfficer,
    type AdminProfile,
    type AdminReport,
    type AdminScheme,
    type AdminSettings
} from "@/data/mockAdminData";
import { createContext, useCallback, useMemo, useState, type ReactNode } from "react";

interface AdminStats {
  totalBeneficiaries: number;
  verifiedBeneficiaries: number;
  pendingBeneficiaries: number;
  rejectedBeneficiaries: number;
  totalOfficers: number;
  activeOfficers: number;
  totalSchemes: number;
  totalGramSabhas: number;
}

interface AdminContextType {
  // Auth
  isAuthenticated: boolean;
  user: AdminProfile | null;
  login: (credentials: { email: string; password: string }) => Promise<boolean>;
  logout: () => void;

  // Data
  beneficiaries: AdminBeneficiary[];
  officers: AdminOfficer[];
  gramSabhas: AdminGramSabha[];
  schemes: AdminScheme[];
  reports: AdminReport[];
  notifications: AdminNotification[];
  stats: AdminStats;
  settings: AdminSettings;

  // Actions
  updateBeneficiaryStatus: (id: string, status: string) => void;
  updateOfficerStatus: (id: string, status: string) => void;
  addScheme: (scheme: Omit<AdminScheme, 'id'>) => void;
  updateScheme: (id: string, updates: Partial<AdminScheme>) => void;
  deleteScheme: (id: string) => void;
  markNotificationAsRead: (id: string) => void;
  updateSettings: (newSettings: Partial<AdminSettings>) => void;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

const beneficiariesStore: AdminBeneficiary[] = mockAdminBeneficiaries.map(b => ({ ...b }));
const officersStore: AdminOfficer[] = mockAdminOfficers.map(o => ({ ...o }));
const gramSabhasStore: AdminGramSabha[] = mockAdminGramSabhas.map(g => ({ ...g }));
const schemesStore: AdminScheme[] = mockAdminSchemes.map(s => ({ ...s }));
const reportsStore: AdminReport[] = mockAdminReports.map(r => ({ ...r }));
const notificationsStore: AdminNotification[] = mockAdminNotifications.map(n => ({ ...n }));
const settingsStore: AdminSettings = { ...defaultAdminSettings };

const buildStats = (): AdminStats => ({
  totalBeneficiaries: beneficiariesStore.length,
  verifiedBeneficiaries: beneficiariesStore.filter(b => b.status === "Verified").length,
  pendingBeneficiaries: beneficiariesStore.filter(b => b.status === "Pending").length,
  rejectedBeneficiaries: beneficiariesStore.filter(b => b.status === "Rejected").length,
  totalOfficers: officersStore.length,
  activeOfficers: officersStore.filter(o => o.status === "Active").length,
  totalSchemes: schemesStore.length,
  totalGramSabhas: gramSabhasStore.length
});

export const AdminProvider = ({ children }: { children: ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<AdminProfile | null>(null);
  const [beneficiaries, setBeneficiaries] = useState<AdminBeneficiary[]>(beneficiariesStore);
  const [officers, setOfficers] = useState<AdminOfficer[]>(officersStore);
  const [gramSabhas, setGramSabhas] = useState<AdminGramSabha[]>(gramSabhasStore);
  const [schemes, setSchemes] = useState<AdminScheme[]>(schemesStore);
  const [reports, setReports] = useState<AdminReport[]>(reportsStore);
  const [notifications, setNotifications] = useState<AdminNotification[]>(notificationsStore);
  const [settings, setSettings] = useState<AdminSettings>(settingsStore);

  const stats = useMemo(() => buildStats(), []);

  const login = useCallback(async (credentials: { email: string; password: string }) => {
    // Mock login - in real app, this would call an API
    if (credentials.email === "admin@gia.gov.in" && credentials.password === "admin123") {
      setIsAuthenticated(true);
      setUser(mockAdminProfile);
      return true;
    }
    return false;
  }, []);

  const logout = useCallback(() => {
    setIsAuthenticated(false);
    setUser(null);
  }, []);

  const updateBeneficiaryStatus = useCallback((id: string, status: string) => {
    setBeneficiaries(prev =>
      prev.map(b => b.id === id ? { ...b, status } : b)
    );
  }, []);

  const updateOfficerStatus = useCallback((id: string, status: string) => {
    setOfficers(prev =>
      prev.map(o => o.id === id ? { ...o, status } : o)
    );
  }, []);

  const addScheme = useCallback((scheme: Omit<AdminScheme, 'id'>) => {
    const newScheme: AdminScheme = {
      ...scheme,
      id: `scheme-${Date.now()}`
    };
    setSchemes(prev => [...prev, newScheme]);
  }, []);

  const updateScheme = useCallback((id: string, updates: Partial<AdminScheme>) => {
    setSchemes(prev =>
      prev.map(s => s.id === id ? { ...s, ...updates } : s)
    );
  }, []);

  const deleteScheme = useCallback((id: string) => {
    setSchemes(prev => prev.filter(s => s.id !== id));
  }, []);

  const markNotificationAsRead = useCallback((id: string) => {
    setNotifications(prev =>
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    );
  }, []);

  const updateSettings = useCallback((newSettings: Partial<AdminSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  }, []);

  const value: AdminContextType = {
    isAuthenticated,
    user,
    login,
    logout,
    beneficiaries,
    officers,
    gramSabhas,
    schemes,
    reports,
    notifications,
    stats,
    settings,
    updateBeneficiaryStatus,
    updateOfficerStatus,
    addScheme,
    updateScheme,
    deleteScheme,
    markNotificationAsRead,
    updateSettings
  };

  return (
    <AdminContext.Provider value={value}>
      {children}
    </AdminContext.Provider>
  );
};

export { AdminContext };
