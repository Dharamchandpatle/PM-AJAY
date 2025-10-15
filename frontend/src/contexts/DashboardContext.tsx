/**
 * Unified Dashboard Context
 * Manages shared data and communication between all dashboards
 */

import { useAuth } from '@/contexts/AuthContext';
import { createContext, ReactNode, useContext, useState } from 'react';

export interface DashboardNotification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  timestamp: Date;
  read: boolean;
  source: 'citizen' | 'officer' | 'sabha' | 'admin';
  targetRoles?: string[];
}

export interface SharedApplication {
  id: string;
  citizenId: string;
  citizenName: string;
  schemeId: string;
  schemeName: string;
  status: 'pending' | 'approved' | 'rejected' | 'under_review';
  appliedDate: Date;
  lastUpdated: Date;
  assignedOfficer?: string;
  sabhaApproval?: boolean;
  documents: string[];
  comments: ApplicationComment[];
}

export interface ApplicationComment {
  id: string;
  author: string;
  authorRole: string;
  message: string;
  timestamp: Date;
  attachments?: string[];
}

interface DashboardContextType {
  // Shared notifications
  notifications: DashboardNotification[];
  unreadCount: number;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  addNotification: (notification: Omit<DashboardNotification, 'id' | 'timestamp' | 'read'>) => void;

  // Shared applications
  applications: SharedApplication[];
  addApplication: (application: Omit<SharedApplication, 'id' | 'appliedDate' | 'lastUpdated' | 'comments'>) => void;
  getApplicationsByStatus: (status: string) => SharedApplication[];
  getApplicationsByRole: (role: string) => SharedApplication[];
  updateApplicationStatus: (id: string, status: SharedApplication['status'], comment?: string) => void;
  addApplicationComment: (applicationId: string, comment: Omit<ApplicationComment, 'id' | 'timestamp'>) => void;

  // Cross-dashboard navigation
  navigateToDashboard: (role: string, path?: string) => void;
  getDashboardUrl: (role: string, path?: string) => string;

  // Shared statistics
  stats: {
    totalCitizens: number;
    totalSchemes: number;
    totalApplications: number;
    approvedApplications: number;
    pendingApplications: number;
    totalOfficers: number;
    activeSabhas: number;
  };

  // Real-time updates
  subscribeToUpdates: (callback: (type: string, data: unknown) => void) => () => void;
}

const DashboardContext = createContext<DashboardContextType | undefined>(undefined);

// Mock data for shared applications
const mockApplications: SharedApplication[] = [
  {
    id: 'APP001',
    citizenId: 'CIT001',
    citizenName: 'Rajesh Kumar',
    schemeId: 'SCH001',
    schemeName: 'PM Kisan Samman Nidhi',
    status: 'approved',
    appliedDate: new Date('2024-01-15'),
    lastUpdated: new Date('2024-01-20'),
    assignedOfficer: 'OFF001',
    sabhaApproval: true,
    documents: ['aadhar.pdf', 'land_records.pdf'],
    comments: [
      {
        id: 'COM001',
        author: 'Priya Sharma',
        authorRole: 'Field Officer',
        message: 'Application verified. All documents are valid.',
        timestamp: new Date('2024-01-18'),
      },
      {
        id: 'COM002',
        author: 'Gram Sabha',
        authorRole: 'Sabha Member',
        message: 'Approved by gram sabha meeting.',
        timestamp: new Date('2024-01-20'),
      },
    ],
  },
  {
    id: 'APP002',
    citizenId: 'CIT002',
    citizenName: 'Sunita Devi',
    schemeId: 'SCH002',
    schemeName: 'Ayushman Bharat',
    status: 'pending',
    appliedDate: new Date('2024-01-20'),
    lastUpdated: new Date('2024-01-20'),
    assignedOfficer: 'OFF002',
    sabhaApproval: false,
    documents: ['aadhar.pdf', 'income_certificate.pdf'],
    comments: [],
  },
];

export function DashboardProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState<DashboardNotification[]>([
    {
      id: 'NOT001',
      title: 'New Application Submitted',
      message: 'Rajesh Kumar has applied for PM Kisan Samman Nidhi',
      type: 'info',
      timestamp: new Date('2024-01-20'),
      read: false,
      source: 'citizen',
      targetRoles: ['officer', 'admin'],
    },
    {
      id: 'NOT002',
      title: 'Application Approved',
      message: 'PM Kisan application for Rajesh Kumar has been approved',
      type: 'success',
      timestamp: new Date('2024-01-20'),
      read: false,
      source: 'officer',
      targetRoles: ['citizen', 'admin', 'sabha'],
    },
  ]);

  const [applications, setApplications] = useState<SharedApplication[]>(mockApplications);

  const unreadCount = notifications.filter(n => !n.read).length;

  // Filter notifications based on user role
  const visibleNotifications = notifications.filter(notification => {
    if (!notification.targetRoles) return true;
    return user && notification.targetRoles.includes(user.role);
  });

  const markAsRead = (id: string) => {
    setNotifications(prev =>
      prev.map(notification =>
        notification.id === id ? { ...notification, read: true } : notification
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev =>
      prev.map(notification => ({ ...notification, read: true }))
    );
  };

  const addNotification = (notificationData: Omit<DashboardNotification, 'id' | 'timestamp' | 'read'>) => {
    const newNotification: DashboardNotification = {
      ...notificationData,
      id: `NOT${Date.now()}`,
      timestamp: new Date(),
      read: false,
    };
    setNotifications(prev => [newNotification, ...prev]);
  };

  const getApplicationsByStatus = (status: string) => {
    return applications.filter(app => app.status === status);
  };

  const getApplicationsByRole = (role: string) => {
    switch (role) {
      case 'officer':
        return applications.filter(app => app.assignedOfficer === user?.id);
      case 'sabha':
        return applications.filter(app => !app.sabhaApproval);
      case 'admin':
        return applications;
      default:
        return [];
    }
  };

  const updateApplicationStatus = (id: string, status: SharedApplication['status'], comment?: string) => {
    setApplications(prev =>
      prev.map(app => {
        if (app.id === id) {
          const updatedApp = { ...app, status, lastUpdated: new Date() };
          if (comment && user) {
            updatedApp.comments.push({
              id: `COM${Date.now()}`,
              author: user.name,
              authorRole: user.role,
              message: comment,
              timestamp: new Date(),
            });
          }
          return updatedApp;
        }
        return app;
      })
    );

    // Add notification for status change
    addNotification({
      title: 'Application Status Updated',
      message: `Application ${id} status changed to ${status}`,
      type: status === 'approved' ? 'success' : status === 'rejected' ? 'error' : 'info',
      source: user?.role as DashboardNotification['source'],
      targetRoles: ['citizen', 'admin', 'sabha'],
    });
  };

  const addApplication = (applicationData: Omit<SharedApplication, 'id' | 'appliedDate' | 'lastUpdated' | 'comments'>) => {
    const newApplication: SharedApplication = {
      ...applicationData,
      id: `APP${Date.now()}`,
      appliedDate: new Date(),
      lastUpdated: new Date(),
      comments: [],
    };
    setApplications(prev => [...prev, newApplication]);

    // Add notification for new application
    addNotification({
      title: 'New Application Submitted',
      message: `Application for ${applicationData.schemeName} has been submitted`,
      type: 'info',
      source: 'citizen',
      targetRoles: ['citizen', 'officer', 'admin'],
    });
  };

  const addApplicationComment = (applicationId: string, commentData: Omit<ApplicationComment, 'id' | 'timestamp'>) => {
    setApplications(prev =>
      prev.map(app => {
        if (app.id === applicationId) {
          return {
            ...app,
            comments: [...app.comments, {
              ...commentData,
              id: `COM${Date.now()}`,
              timestamp: new Date(),
            }],
            lastUpdated: new Date(),
          };
        }
        return app;
      })
    );
  };

  const navigateToDashboard = (role: string, path: string = 'dashboard') => {
    const basePaths = {
      citizen: '/citizen',
      officer: '/officer',
      sabha: '/sabha',
      admin: '/admin',
    };
    const basePath = basePaths[role as keyof typeof basePaths] || '/';
    window.location.href = `${basePath}/${path}`;
  };

  const getDashboardUrl = (role: string, path: string = 'dashboard') => {
    const basePaths = {
      citizen: '/citizen',
      officer: '/officer',
      sabha: '/sabha',
      admin: '/admin',
    };
    const basePath = basePaths[role as keyof typeof basePaths] || '/';
    return `${basePath}/${path}`;
  };

  const stats = {
    totalCitizens: 1250,
    totalSchemes: 25,
    totalApplications: applications.length,
    approvedApplications: applications.filter(app => app.status === 'approved').length,
    pendingApplications: applications.filter(app => app.status === 'pending').length,
    totalOfficers: 45,
    activeSabhas: 12,
  };

  const subscribeToUpdates = (callback: (type: string, data: unknown) => void) => {
    // Mock real-time updates
    const interval = setInterval(() => {
      callback('stats_update', stats);
    }, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  };

  const value: DashboardContextType = {
    notifications: visibleNotifications,
    unreadCount,
    markAsRead,
    markAllAsRead,
    addNotification,
    applications,
    addApplication,
    getApplicationsByStatus,
    getApplicationsByRole,
    updateApplicationStatus,
    addApplicationComment,
    navigateToDashboard,
    getDashboardUrl,
    stats,
    subscribeToUpdates,
  };

  return (
    <DashboardContext.Provider value={value}>
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const context = useContext(DashboardContext);
  if (context === undefined) {
    throw new Error('useDashboard must be used within a DashboardProvider');
  }
  return context;
}