import {
    defaultSabhaSettings,
    mockSabhaApplications,
    mockSabhaMeetings,
    mockSabhaProfile,
    monthlyProgress,
    type SabhaApplication,
    type SabhaApplicationStatus,
    type SabhaMeeting,
    type SabhaProfile,
    type SabhaSettings
} from "@/data/mockApplications";
import { createContext, useCallback, useMemo, useState, type ReactNode } from "react";

interface SabhaStats {
  totalApplications: number;
  pendingVerifications: number;
  approvedBySabha: number;
  forwardedToDistrict: number;
}

interface SabhaContextType {
  // Auth
  isAuthenticated: boolean;
  user: SabhaProfile | null;
  login: (credentials: { email: string; password: string }) => Promise<boolean>;
  logout: () => void;

  // Data
  applications: SabhaApplication[];
  meetings: SabhaMeeting[];
  stats: SabhaStats;
  monthlyData: typeof monthlyProgress;
  settings: SabhaSettings;

  // Actions
  updateApplicationStatus: (id: string, status: SabhaApplicationStatus, remarks?: string) => void;
  addMeeting: (meeting: Omit<SabhaMeeting, 'id'>) => void;
  updateSettings: (newSettings: Partial<SabhaSettings>) => void;
}

const SabhaContext = createContext<SabhaContextType | undefined>(undefined);

const applicationsStore: SabhaApplication[] = mockSabhaApplications.map(a => ({ ...a }));
const meetingsStore: SabhaMeeting[] = mockSabhaMeetings.map(m => ({ ...m }));
const settingsStore: SabhaSettings = { ...defaultSabhaSettings };

const buildStats = (): SabhaStats => ({
  totalApplications: applicationsStore.length,
  pendingVerifications: applicationsStore.filter(a => a.status === "Pending").length,
  approvedBySabha: applicationsStore.filter(a => a.status === "Approved by Sabha").length,
  forwardedToDistrict: applicationsStore.filter(a => a.status === "Forwarded to District").length
});

export const SabhaProvider = ({ children }: { children: ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<SabhaProfile | null>(null);
  const [applications, setApplications] = useState<SabhaApplication[]>(applicationsStore);
  const [meetings, setMeetings] = useState<SabhaMeeting[]>(meetingsStore);
  const [settings, setSettings] = useState<SabhaSettings>(settingsStore);

  const stats = useMemo(() => buildStats(), []);

  const login = useCallback(async (credentials: { email: string; password: string }) => {
    // Mock login - in real app, this would call an API
    if (credentials.email === "ramesh.prasad@sabha.gov.in" && credentials.password === "password") {
      setIsAuthenticated(true);
      setUser(mockSabhaProfile);
      return true;
    }
    return false;
  }, []);

  const logout = useCallback(() => {
    setIsAuthenticated(false);
    setUser(null);
  }, []);

  const updateApplicationStatus = useCallback((id: string, status: SabhaApplicationStatus, remarks?: string) => {
    setApplications(prev =>
      prev.map(app =>
        app.id === id
          ? { ...app, status, remarks: remarks || app.remarks }
          : app
      )
    );
  }, []);

  const addMeeting = useCallback((meeting: Omit<SabhaMeeting, 'id'>) => {
    const newMeeting: SabhaMeeting = {
      ...meeting,
      id: `MTG-${Date.now()}`
    };
    setMeetings(prev => [...prev, newMeeting]);
  }, []);

  const updateSettings = useCallback((newSettings: Partial<SabhaSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  }, []);

  const value: SabhaContextType = {
    isAuthenticated,
    user,
    login,
    logout,
    applications,
    meetings,
    stats,
    monthlyData: monthlyProgress,
    settings,
    updateApplicationStatus,
    addMeeting,
    updateSettings
  };

  return (
    <SabhaContext.Provider value={value}>
      {children}
    </SabhaContext.Provider>
  );
};

export { SabhaContext };
