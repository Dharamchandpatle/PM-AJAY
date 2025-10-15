// Mock data for Admin Dashboard

export interface AdminBeneficiary {
  id: string;
  name: string;
  aadhaar: string;
  scheme: string;
  status: "Verified" | "Pending" | "Rejected";
  district: string;
  state: string;
  approvedBy: string;
  applicationDate: string;
  income: number;
  documents: string[];
}

export interface AdminOfficer {
  id: string;
  name: string;
  role: "Field Officer" | "Gram Sabha Member" | "District Officer";
  district: string;
  state: string;
  status: "Active" | "Inactive";
  email: string;
  phone: string;
  joinDate: string;
}

export interface AdminGramSabha {
  id: string;
  name: string;
  district: string;
  state: string;
  block: string;
  totalMembers: number;
  pendingApprovals: number;
  approvedApplications: number;
  lastActivity: string;
  status: "Active" | "Pending" | "Inactive";
  recentActivities: Array<{
    action: string;
    count: number;
  }>;
}

export interface AdminScheme {
  id: string;
  name: string;
  objective: string;
  beneficiariesCovered: number;
  targetBeneficiaries: number;
  budget: number;
  utilizedBudget: number;
  status: "Active" | "Inactive";
  startDate: string;
  endDate: string;
}

export interface AdminReport {
  id: string;
  title: string;
  type: "Beneficiary Growth" | "Fund Allocation" | "Approval Trends" | "District Performance";
  generatedDate: string;
  data: Record<string, unknown>;
}

export interface AdminNotification {
  id: string;
  title: string;
  message: string;
  type: "info" | "warning" | "success" | "error";
  read: boolean;
  timestamp: string;
}

export interface AdminProfile {
  id: string;
  name: string;
  designation: string;
  department: string;
  email: string;
  phone: string;
  avatar?: string;
}

export interface AdminSettings {
  theme: "light" | "dark";
  notifications: boolean;
  autoRefresh: boolean;
  language: string;
}

// Mock Beneficiaries
export const mockAdminBeneficiaries: AdminBeneficiary[] = [
  {
    id: "ben-001",
    name: "Dharamchand Patle",
    aadhaar: "XXXX-XXXX-1234",
    scheme: "PM Awas Yojana",
    status: "Verified",
    district: "Patna",
    state: "Bihar",
    approvedBy: "Field Officer - Ram Prasad",
    applicationDate: "2024-01-15",
    income: 85000,
    documents: ["Aadhaar Card", "Income Certificate", "Bank Statement"]
  },
  {
    id: "ben-002",
    name: "Priya Sharma",
    aadhaar: "XXXX-XXXX-5678",
    scheme: "PM Kisan",
    status: "Pending",
    district: "Jaipur",
    state: "Rajasthan",
    approvedBy: "Pending Review",
    applicationDate: "2024-02-20",
    income: 120000,
    documents: ["Aadhaar Card", "Land Documents", "Bank Statement"]
  },
  {
    id: "ben-003",
    name: "Amit Singh",
    aadhaar: "XXXX-XXXX-9012",
    scheme: "Ayushman Bharat",
    status: "Rejected",
    district: "Lucknow",
    state: "Uttar Pradesh",
    approvedBy: "District Officer - S.K. Verma",
    applicationDate: "2024-01-10",
    income: 65000,
    documents: ["Aadhaar Card", "Medical Certificate"]
  },
  {
    id: "ben-004",
    name: "Sunita Devi",
    aadhaar: "XXXX-XXXX-3456",
    scheme: "PM Awas Yojana",
    status: "Verified",
    district: "Ranchi",
    state: "Jharkhand",
    approvedBy: "Gram Sabha - Village Council",
    applicationDate: "2024-03-05",
    income: 95000,
    documents: ["Aadhaar Card", "Income Certificate", "Property Documents"]
  },
  {
    id: "ben-005",
    name: "Vijay Patel",
    aadhaar: "XXXX-XXXX-7890",
    scheme: "PM Kisan",
    status: "Pending",
    district: "Ahmedabad",
    state: "Gujarat",
    approvedBy: "Under Review",
    applicationDate: "2024-02-28",
    income: 110000,
    documents: ["Aadhaar Card", "Land Records", "Bank Statement"]
  }
];

// Mock Officers
export const mockAdminOfficers: AdminOfficer[] = [
  {
    id: "off-001",
    name: "Ram Prasad",
    role: "Field Officer",
    district: "Patna",
    state: "Bihar",
    status: "Active",
    email: "ram.prasad@gia.gov.in",
    phone: "+91-9876543210",
    joinDate: "2023-06-15"
  },
  {
    id: "off-002",
    name: "S.K. Verma",
    role: "District Officer",
    district: "Lucknow",
    state: "Uttar Pradesh",
    status: "Active",
    email: "sk.verma@gia.gov.in",
    phone: "+91-9876543211",
    joinDate: "2022-08-20"
  },
  {
    id: "off-003",
    name: "Meera Joshi",
    role: "Gram Sabha Member",
    district: "Jaipur",
    state: "Rajasthan",
    status: "Active",
    email: "meera.joshi@gia.gov.in",
    phone: "+91-9876543212",
    joinDate: "2023-01-10"
  },
  {
    id: "off-004",
    name: "Arun Kumar",
    role: "Field Officer",
    district: "Ranchi",
    state: "Jharkhand",
    status: "Inactive",
    email: "arun.kumar@gia.gov.in",
    phone: "+91-9876543213",
    joinDate: "2023-03-22"
  }
];

// Mock Gram Sabhas
export const mockAdminGramSabhas: AdminGramSabha[] = [
  {
    id: "gs-001",
    name: "Village Council - Patna Rural",
    district: "Patna",
    state: "Bihar",
    block: "Patna Rural",
    totalMembers: 12,
    pendingApprovals: 8,
    approvedApplications: 45,
    lastActivity: "2024-03-15",
    status: "Pending",
    recentActivities: [
      { action: "Applications Approved", count: 3 },
      { action: "New Applications", count: 5 }
    ]
  },
  {
    id: "gs-002",
    name: "Gram Panchayat - Jaipur North",
    district: "Jaipur",
    state: "Rajasthan",
    block: "Jaipur North",
    totalMembers: 15,
    pendingApprovals: 12,
    approvedApplications: 67,
    lastActivity: "2024-03-14",
    status: "Pending",
    recentActivities: [
      { action: "Applications Approved", count: 7 },
      { action: "New Applications", count: 8 }
    ]
  },
  {
    id: "gs-003",
    name: "Village Council - Lucknow East",
    district: "Lucknow",
    state: "Uttar Pradesh",
    block: "Lucknow East",
    totalMembers: 10,
    pendingApprovals: 5,
    approvedApplications: 32,
    lastActivity: "2024-03-13",
    status: "Pending",
    recentActivities: [
      { action: "Applications Approved", count: 2 },
      { action: "New Applications", count: 3 }
    ]
  },
  {
    id: "gs-004",
    name: "Gram Sabha - Ranchi Central",
    district: "Ranchi",
    state: "Jharkhand",
    block: "Ranchi Central",
    totalMembers: 14,
    pendingApprovals: 15,
    approvedApplications: 78,
    lastActivity: "2024-03-16",
    status: "Pending",
    recentActivities: [
      { action: "Applications Approved", count: 12 },
      { action: "New Applications", count: 15 }
    ]
  }
];

// Mock Schemes
export const mockAdminSchemes: AdminScheme[] = [
  {
    id: "scheme-001",
    name: "PM Awas Yojana",
    objective: "Providing affordable housing to rural poor",
    beneficiariesCovered: 1800000,
    targetBeneficiaries: 2500000,
    budget: 50000000000,
    utilizedBudget: 36000000000,
    status: "Active",
    startDate: "2021-01-01",
    endDate: "2025-12-31"
  },
  {
    id: "scheme-002",
    name: "PM Kisan",
    objective: "Income support to small and marginal farmers",
    beneficiariesCovered: 9500000,
    targetBeneficiaries: 11000000,
    budget: 75000000000,
    utilizedBudget: 57000000000,
    status: "Active",
    startDate: "2019-12-01",
    endDate: "2024-12-31"
  },
  {
    id: "scheme-003",
    name: "Ayushman Bharat",
    objective: "Universal health coverage for citizens",
    beneficiariesCovered: 35000000,
    targetBeneficiaries: 50000000,
    budget: 64000000000,
    utilizedBudget: 44800000000,
    status: "Active",
    startDate: "2018-09-23",
    endDate: "2025-03-31"
  },
  {
    id: "scheme-004",
    name: "Pradhan Mantri Jan Dhan Yojana",
    objective: "Financial inclusion for all citizens",
    beneficiariesCovered: 4500000,
    targetBeneficiaries: 5000000,
    budget: 1500000000,
    utilizedBudget: 1350000000,
    status: "Active",
    startDate: "2014-08-28",
    endDate: "2024-08-28"
  }
];

// Mock Reports
export const mockAdminReports: AdminReport[] = [
  {
    id: "report-001",
    title: "Monthly Beneficiary Growth Report",
    type: "Beneficiary Growth",
    generatedDate: "2024-03-15",
    data: {
      labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
      values: [1200, 1350, 1180, 1420, 1380, 1520]
    }
  },
  {
    id: "report-002",
    title: "Fund Allocation by State",
    type: "Fund Allocation",
    generatedDate: "2024-03-10",
    data: {
      labels: ["UP", "Bihar", "Rajasthan", "MP", "Maharashtra"],
      values: [25, 18, 15, 12, 30]
    }
  }
];

// Mock Notifications
export const mockAdminNotifications: AdminNotification[] = [
  {
    id: "notif-001",
    title: "New Scheme Launched",
    message: "PM Garib Kalyan Anna Yojana has been launched in 5 new districts",
    type: "info",
    read: false,
    timestamp: "2024-03-15T10:30:00Z"
  },
  {
    id: "notif-002",
    title: "Data Sync Completed",
    message: "Beneficiary data synchronization completed successfully for Bihar state",
    type: "success",
    read: true,
    timestamp: "2024-03-14T15:45:00Z"
  },
  {
    id: "notif-003",
    title: "System Maintenance",
    message: "Scheduled maintenance will occur tonight from 2 AM to 4 AM IST",
    type: "warning",
    read: false,
    timestamp: "2024-03-13T09:00:00Z"
  }
];

// Mock Profile
export const mockAdminProfile: AdminProfile = {
  id: "admin-001",
  name: "Dharamchand Patle",
  designation: "Director General",
  department: "Ministry of Rural Development",
  email: "dharamchand.patle@gia.gov.in",
  phone: "+91-9876543200"
};

// Default Settings
export const defaultAdminSettings: AdminSettings = {
  theme: "light",
  notifications: true,
  autoRefresh: false,
  language: "en"
};