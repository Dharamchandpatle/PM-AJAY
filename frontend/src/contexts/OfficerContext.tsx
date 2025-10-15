import {
    defaultOfficerSettings,
    mockActivities,
    mockApplications,
    mockBeneficiaries,
    monthlyMetrics,
    officerProfile,
    schemeBreakdown,
    verificationOutcome,
    type Application,
    type Beneficiary,
    type MonthlyMetric,
    type OfficerProfileSummary,
    type OfficerSettings,
    type VerificationActivity,
    type VerificationStatus
} from "@/data/mockBeneficiaries";
import axios, { type AxiosAdapter, type AxiosResponse } from "axios";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

const delay = (ms: number = 450) => new Promise(resolve => setTimeout(resolve, ms));

let beneficiariesStore: Beneficiary[] = mockBeneficiaries.map(b => ({ ...b }));
let applicationsStore: Application[] = mockApplications.map(a => ({ ...a }));
let activitiesStore: VerificationActivity[] = mockActivities.map(a => ({ ...a }));
let settingsStore: OfficerSettings = { ...defaultOfficerSettings };

interface DashboardPayload {
  officer: OfficerProfileSummary;
  stats: OfficerStats;
  beneficiaries: Beneficiary[];
  applications: Application[];
  activities: VerificationActivity[];
  monthly: MonthlyMetric[];
  schemeBreakdown: typeof schemeBreakdown;
  verificationOutcome: typeof verificationOutcome;
  settings: OfficerSettings;
}

const buildStats = (): OfficerStats => ({
  totalApplications: applicationsStore.length,
  verifiedBeneficiaries: beneficiariesStore.filter(b => b.status === "Verified").length,
  pendingVerifications: beneficiariesStore.filter(b => b.status === "Pending" || b.status === "On Hold").length,
  lastSync: new Date().toISOString()
});

const mockAdapter: AxiosAdapter = async (config) => {
  const method = (config.method || "get").toLowerCase();
  const url = config.url || "";
  await delay();

  const buildResponse = <T,>(data: T, status = 200): AxiosResponse<T> => ({
    data,
    status,
    statusText: status === 200 ? "OK" : "ERROR",
    headers: {},
    config
  });

  if (url === "/officer/login" && method === "post") {
    const payload = typeof config.data === "string" ? JSON.parse(config.data) : config.data;
    if (payload?.email === officerProfile.email && payload?.password === "demo123") {
      return buildResponse({ officer: officerProfile }, 200);
    }
    throw new Error("Invalid credentials");
  }

  if (url === "/officer/logout" && method === "post") {
    return buildResponse({ success: true });
  }

  if (url === "/officer/dashboard" && method === "get") {
    const payload: DashboardPayload = {
      officer: officerProfile,
      stats: buildStats(),
      beneficiaries: beneficiariesStore,
      applications: applicationsStore,
      activities: activitiesStore,
      monthly: monthlyMetrics,
      schemeBreakdown,
      verificationOutcome,
      settings: settingsStore
    };
    return buildResponse(payload);
  }

  if (url?.startsWith("/officer/beneficiaries/") && method === "patch") {
    const beneficiaryId = url.split("/").pop();
    const payload = typeof config.data === "string" ? JSON.parse(config.data) : config.data;
    beneficiariesStore = beneficiariesStore.map(b =>
      b.id === beneficiaryId ? { ...b, status: payload.status as VerificationStatus, remarks: payload.remarks ?? b.remarks } : b
    );
    const baseBeneficiary = beneficiariesStore.find(b => b.id === beneficiaryId);
    const action: VerificationActivity["action"] = payload.status === "Verified"
      ? "Verified"
      : payload.status === "Rejected"
        ? "Rejected"
        : "Held";
    activitiesStore = [
      {
        id: `ACT-${Date.now()}`,
        beneficiaryName: payload.name ?? baseBeneficiary?.name ?? "",
        action,
        scheme: payload.scheme ?? baseBeneficiary?.scheme ?? "",
        timestamp: new Date().toISOString(),
        district: payload.district ?? baseBeneficiary?.district ?? officerProfile.district
      },
      ...activitiesStore
    ].slice(0, 25);
    return buildResponse({ success: true, beneficiaries: beneficiariesStore, activities: activitiesStore, stats: buildStats() });
  }

  if (url?.startsWith("/officer/applications/") && method === "patch") {
    const applicationId = url.split("/").pop();
    const payload = typeof config.data === "string" ? JSON.parse(config.data) : config.data;
    applicationsStore = applicationsStore.map(app =>
      app.id === applicationId ? { ...app, status: payload.status ?? app.status, remarks: payload.remarks ?? app.remarks } : app
    );
    const baseApplication = applicationsStore.find(app => app.id === applicationId);
    const action: VerificationActivity["action"] = payload.status === "Forwarded" ? "Forwarded" : "Verified";
    activitiesStore = [
      {
        id: `ACT-${Date.now()}`,
        beneficiaryName: payload.beneficiaryName ?? baseApplication?.beneficiaryName ?? "",
        action,
        scheme: payload.scheme ?? baseApplication?.scheme ?? "",
        timestamp: new Date().toISOString(),
        district: payload.district ?? officerProfile.district
      },
      ...activitiesStore
    ].slice(0, 25);
    return buildResponse({ success: true, applications: applicationsStore, activities: activitiesStore, stats: buildStats() });
  }

  if (url === "/officer/settings" && method === "patch") {
    const payload = typeof config.data === "string" ? JSON.parse(config.data) : config.data;
    settingsStore = { ...settingsStore, ...payload };
    return buildResponse({ success: true, settings: settingsStore });
  }

  return buildResponse({ message: "Not found" }, 404);
};

const api = axios.create({
  baseURL: "/api",
  adapter: mockAdapter
});

export interface OfficerStats {
  totalApplications: number;
  verifiedBeneficiaries: number;
  pendingVerifications: number;
  lastSync: string;
}

interface OfficerContextValue {
  officer: OfficerProfileSummary | null;
  isAuthenticated: boolean;
  loading: boolean;
  stats: OfficerStats;
  beneficiaries: Beneficiary[];
  applications: Application[];
  activities: VerificationActivity[];
  monthly: MonthlyMetric[];
  schemeBreakdown: typeof schemeBreakdown;
  verificationOutcome: typeof verificationOutcome;
  settings: OfficerSettings;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  refresh: () => Promise<void>;
  updateBeneficiaryStatus: (id: string, status: VerificationStatus, meta?: Partial<Beneficiary>) => Promise<void>;
  updateApplicationStatus: (id: string, status: Application["status"], meta?: Partial<Application>) => Promise<void>;
  updateSettings: (payload: Partial<OfficerSettings>) => Promise<void>;
}

const OfficerContext = createContext<OfficerContextValue | undefined>(undefined);

export const OfficerProvider = ({ children }: { children: ReactNode }) => {
  const [officer, setOfficer] = useState<OfficerProfileSummary | null>(null);
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState<OfficerStats>(buildStats());
  const [beneficiaries, setBeneficiaries] = useState<Beneficiary[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [activities, setActivities] = useState<VerificationActivity[]>([]);
  const [monthly] = useState<MonthlyMetric[]>(monthlyMetrics);
  const [settings, setSettings] = useState<OfficerSettings>(settingsStore);

  const hydrateFromDashboard = useCallback((payload: DashboardPayload) => {
    setOfficer(payload.officer);
    setStats(payload.stats);
    setBeneficiaries(payload.beneficiaries);
    setApplications(payload.applications);
    setActivities(payload.activities);
    setSettings(payload.settings);
  }, []);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.get<DashboardPayload>("/officer/dashboard");
      hydrateFromDashboard(data);
    } finally {
      setLoading(false);
    }
  }, [hydrateFromDashboard]);

  const login = useCallback(async (email: string, password: string) => {
    setLoading(true);
    try {
      const { data } = await api.post<{ officer: OfficerProfileSummary }>("/officer/login", { email, password });
      localStorage.setItem("officer_session", JSON.stringify({ officer: data.officer }));
      const dashboard = await api.get<DashboardPayload>("/officer/dashboard");
      hydrateFromDashboard(dashboard.data);
    } finally {
      setLoading(false);
    }
  }, [hydrateFromDashboard]);

  const logout = useCallback(async () => {
    await api.post("/officer/logout");
    localStorage.removeItem("officer_session");
    setOfficer(null);
    setBeneficiaries([]);
    setApplications([]);
    setActivities([]);
    setStats(buildStats());
  }, []);

  const updateBeneficiaryStatus = useCallback(async (id: string, status: VerificationStatus, meta?: Partial<Beneficiary>) => {
    setLoading(true);
    try {
      const { data } = await api.patch("/officer/beneficiaries/" + id, { status, ...meta });
      setBeneficiaries(data.beneficiaries);
      setActivities(data.activities);
      setStats(data.stats);
    } finally {
      setLoading(false);
    }
  }, []);

  const updateApplicationStatus = useCallback(async (id: string, status: Application["status"], meta?: Partial<Application>) => {
    setLoading(true);
    try {
      const { data } = await api.patch("/officer/applications/" + id, { status, ...meta });
      setApplications(data.applications);
      setActivities(data.activities);
      setStats(data.stats);
    } finally {
      setLoading(false);
    }
  }, []);

  const updateSettings = useCallback(async (payload: Partial<OfficerSettings>) => {
    setLoading(true);
    try {
      const { data } = await api.patch("/officer/settings", payload);
      setSettings(data.settings);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const stored = localStorage.getItem("officer_session");
    if (stored) {
      const parsed = JSON.parse(stored) as { officer: OfficerProfileSummary };
      setOfficer(parsed.officer);
      refresh();
    }
  }, [refresh]);

  const value: OfficerContextValue = useMemo(() => ({
    officer,
    isAuthenticated: !!officer,
    loading,
    stats,
    beneficiaries,
    applications,
    activities,
    monthly,
    schemeBreakdown,
    verificationOutcome,
    settings,
    login,
    logout,
    refresh,
    updateBeneficiaryStatus,
    updateApplicationStatus,
    updateSettings
  }), [officer, loading, stats, beneficiaries, applications, activities, monthly, settings, login, logout, refresh, updateBeneficiaryStatus, updateApplicationStatus, updateSettings]);

  return <OfficerContext.Provider value={value}>{children}</OfficerContext.Provider>;
};

export const useOfficerContext = () => {
  const context = useContext(OfficerContext);
  if (!context) {
    throw new Error("useOfficerContext must be used within an OfficerProvider");
  }
  return context;
};
