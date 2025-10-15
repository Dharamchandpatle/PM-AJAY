export type VerificationStatus = "Verified" | "Pending" | "Rejected" | "On Hold";

type IncomeSource = "Agriculture" | "Small Business" | "Daily Wage" | "Service";

export interface Beneficiary {
  id: string;
  name: string;
  aadhaar: string;
  district: string;
  village: string;
  scheme: string;
  phone: string;
  incomeSource: IncomeSource;
  lastUpdated: string;
  status: VerificationStatus;
  documents: string[];
  remarks?: string;
}

export interface Application {
  id: string;
  beneficiaryId: string;
  beneficiaryName: string;
  scheme: string;
  status: "Submitted" | "Under Review" | "Verified" | "Forwarded";
  remarks: string;
  submittedOn: string;
}

export interface VerificationActivity {
  id: string;
  beneficiaryName: string;
  action: "Verified" | "Rejected" | "Held" | "Forwarded";
  scheme: string;
  timestamp: string;
  district: string;
}

export interface MonthlyMetric {
  month: string;
  verified: number;
  approvals: number;
  pending: number;
}

export interface SchemeBreakdown {
  name: string;
  value: number;
}

export interface OfficerProfileSummary {
  id: string;
  name: string;
  email: string;
  designation: string;
  district: string;
  phone: string;
  totalVerified: number;
  pendingReviews: number;
  avatarUrl: string;
}

export interface OfficerSettings {
  emailNotifications: boolean;
  smsNotifications: boolean;
  autoSync: boolean;
  darkMode: boolean;
}

export const mockBeneficiaries: Beneficiary[] = [
  {
    id: "BEN-1001",
    name: "Dharamchand Patle",
    aadhaar: "1234 5678 9012",
    district: "Patna",
    village: "Rampur",
    scheme: "PM Awas Yojana",
    phone: "+91 98765 43210",
    incomeSource: "Daily Wage",
    lastUpdated: "2025-10-09T10:22:00Z",
    status: "Verified",
    documents: ["Aadhaar Card", "Income Certificate", "Bank Passbook"],
    remarks: "Site verified on 08 Oct 2025"
  },
  {
    id: "BEN-1002",
    name: "Priya Sharma",
    aadhaar: "2345 6789 0123",
    district: "Gaya",
    village: "Dhobighat",
    scheme: "PM Kisan",
    phone: "+91 91234 56780",
    incomeSource: "Agriculture",
    lastUpdated: "2025-10-11T09:10:00Z",
    status: "Pending",
    documents: ["Aadhaar Card", "Land Ownership Certificate"],
    remarks: "Awaiting land measurement documents"
  },
  {
    id: "BEN-1003",
    name: "Anita Singh",
    aadhaar: "3456 7890 1234",
    district: "Nalanda",
    village: "Bhagalpur",
    scheme: "PM Matritva Vandana",
    phone: "+91 99887 66554",
    incomeSource: "Service",
    lastUpdated: "2025-10-12T05:40:00Z",
    status: "On Hold",
    documents: ["Aadhaar Card", "Medical Certificate"],
    remarks: "Need clarification on hospital bills"
  },
  {
    id: "BEN-1004",
    name: "Mohammad Iqbal",
    aadhaar: "4567 8901 2345",
    district: "Patna",
    village: "Saidpur",
    scheme: "Skill India",
    phone: "+91 90909 80808",
    incomeSource: "Small Business",
    lastUpdated: "2025-10-08T14:35:00Z",
    status: "Verified",
    documents: ["Aadhaar Card", "Training Certificate"],
    remarks: "Completed skill training in September"
  },
  {
    id: "BEN-1005",
    name: "Sunita Devi",
    aadhaar: "5678 9012 3456",
    district: "Muzaffarpur",
    village: "Sultanganj",
    scheme: "Ujjwala Yojana",
    phone: "+91 97654 32109",
    incomeSource: "Agriculture",
    lastUpdated: "2025-10-10T12:50:00Z",
    status: "Pending",
    documents: ["Aadhaar Card", "Income Certificate", "Ration Card"],
    remarks: "Household survey scheduled"
  }
];

export const mockApplications: Application[] = [
  {
    id: "APP-5011",
    beneficiaryId: "BEN-1002",
    beneficiaryName: "Priya Sharma",
    scheme: "PM Kisan",
    status: "Submitted",
    remarks: "New application from district Gaya",
    submittedOn: "2025-10-11T04:12:00Z"
  },
  {
    id: "APP-5012",
    beneficiaryId: "BEN-1003",
    beneficiaryName: "Anita Singh",
    scheme: "PM Matritva Vandana",
    status: "Under Review",
    remarks: "Awaiting supporting bills",
    submittedOn: "2025-10-10T08:20:00Z"
  },
  {
    id: "APP-5013",
    beneficiaryId: "BEN-1004",
    beneficiaryName: "Mohammad Iqbal",
    scheme: "Skill India",
    status: "Verified",
    remarks: "Field visit completed",
    submittedOn: "2025-10-07T16:45:00Z"
  }
];

export const mockActivities: VerificationActivity[] = [
  {
    id: "ACT-9001",
    beneficiaryName: "Dharamchand Patle",
    action: "Verified",
    scheme: "PM Awas Yojana",
    timestamp: "2025-10-12T10:15:00Z",
    district: "Patna"
  },
  {
    id: "ACT-9002",
    beneficiaryName: "Priya Sharma",
    action: "Forwarded",
    scheme: "PM Kisan",
    timestamp: "2025-10-11T09:05:00Z",
    district: "Gaya"
  },
  {
    id: "ACT-9003",
    beneficiaryName: "Anita Singh",
    action: "Held",
    scheme: "PM Matritva Vandana",
    timestamp: "2025-10-10T18:40:00Z",
    district: "Nalanda"
  },
  {
    id: "ACT-9004",
    beneficiaryName: "Sunita Devi",
    action: "Verified",
    scheme: "Ujjwala Yojana",
    timestamp: "2025-10-09T12:15:00Z",
    district: "Muzaffarpur"
  }
];

export const monthlyMetrics: MonthlyMetric[] = [
  { month: "Apr", verified: 42, approvals: 38, pending: 12 },
  { month: "May", verified: 54, approvals: 49, pending: 15 },
  { month: "Jun", verified: 63, approvals: 60, pending: 11 },
  { month: "Jul", verified: 71, approvals: 68, pending: 9 },
  { month: "Aug", verified: 80, approvals: 74, pending: 14 },
  { month: "Sep", verified: 95, approvals: 87, pending: 8 },
  { month: "Oct", verified: 58, approvals: 52, pending: 10 }
];

export const schemeBreakdown: SchemeBreakdown[] = [
  { name: "PM Awas Yojana", value: 38 },
  { name: "PM Kisan", value: 27 },
  { name: "Skill India", value: 15 },
  { name: "Ujjwala Yojana", value: 12 },
  { name: "Matritva Vandana", value: 8 }
];

export const verificationOutcome = [
  { name: "Verified", value: 142 },
  { name: "Pending", value: 34 },
  { name: "Rejected", value: 12 },
  { name: "On Hold", value: 9 }
];

export const officerProfile: OfficerProfileSummary = {
  id: "OFF-782",
  name: "Dharamchand Patle",
  email: "dharamchand.patle@gov.in",
  designation: "Field Verification Officer",
  district: "Patna",
  phone: "+91 98234 56780",
  totalVerified: 482,
  pendingReviews: 23,
  avatarUrl: "https://ui-avatars.com/api/?name=Dharamchand+Patle&background=1B7431&color=fff"
};

export const defaultOfficerSettings: OfficerSettings = {
  emailNotifications: true,
  smsNotifications: true,
  autoSync: false,
  darkMode: false
};
