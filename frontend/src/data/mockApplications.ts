export interface Application {
  id: string;
  schemeId: string;
  schemeTitle: string;
  applicantName: string;
  applicationDate: string;
  status: 'Submitted' | 'Under Review' | 'Verified' | 'Approved' | 'Rejected' | 'Payment Pending' | 'Completed';
  statusDescription: string;
  lastUpdated: string;
  documents: {
    name: string;
    status: 'Pending' | 'Submitted' | 'Verified' | 'Rejected';
    remarks?: string;
  }[];
  remarks?: string;
  expectedCompletionDate?: string;
  amount?: number;
}

export const mockApplications: Application[] = [
  {
    id: 'APP001',
    schemeId: '1',
    schemeTitle: 'Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)',
    applicantName: 'Rajesh Kumar Sharma',
    applicationDate: '2024-01-15',
    status: 'Approved',
    statusDescription: 'Application has been approved and payment is being processed',
    lastUpdated: '2024-01-20',
    documents: [
      {
        name: 'Aadhaar Card',
        status: 'Verified',
        remarks: 'Document verified successfully'
      },
      {
        name: 'Land Records',
        status: 'Verified',
        remarks: 'Land ownership confirmed'
      },
      {
        name: 'Bank Details',
        status: 'Verified',
        remarks: 'Account details verified'
      }
    ],
    remarks: 'All documents verified. Eligible for ₹6,000 annual benefit.',
    expectedCompletionDate: '2024-01-25',
    amount: 6000
  },
  {
    id: 'APP002',
    schemeId: '2',
    schemeTitle: 'Pradhan Mantri Awas Yojana (PMAY)',
    applicantName: 'Priya Sharma',
    applicationDate: '2024-01-18',
    status: 'Under Review',
    statusDescription: 'Application is under review by the Gram Sabha',
    lastUpdated: '2024-01-22',
    documents: [
      {
        name: 'Aadhaar Card',
        status: 'Verified'
      },
      {
        name: 'Income Certificate',
        status: 'Under Review'
      },
      {
        name: 'Bank Account Details',
        status: 'Verified'
      },
      {
        name: 'Property Documents',
        status: 'Pending',
        remarks: 'Additional documents required'
      }
    ],
    remarks: 'Please submit property ownership documents within 15 days.',
    expectedCompletionDate: '2024-02-15',
    amount: 250000
  },
  {
    id: 'APP003',
    schemeId: '3',
    schemeTitle: 'Skill India Mission - PMKVY',
    applicantName: 'Amit Singh',
    applicationDate: '2024-01-20',
    status: 'Verified',
    statusDescription: 'Application verified and forwarded to training center',
    lastUpdated: '2024-01-25',
    documents: [
      {
        name: 'Aadhaar Card',
        status: 'Verified'
      },
      {
        name: 'Educational Certificate',
        status: 'Verified'
      },
      {
        name: 'Course Enrollment',
        status: 'Verified'
      }
    ],
    remarks: 'Approved for 6-month skill development course',
    expectedCompletionDate: '2024-02-18',
    amount: 25000
  },
  {
    id: 'APP004',
    schemeId: '4',
    schemeTitle: 'Ayushman Bharat - PMJAY',
    applicantName: 'Sunita Devi',
    applicationDate: '2024-01-22',
    status: 'Submitted',
    statusDescription: 'Application submitted and pending verification',
    lastUpdated: '2024-01-22',
    documents: [
      {
        name: 'Aadhaar Card',
        status: 'Submitted'
      },
      {
        name: 'Income Certificate',
        status: 'Pending'
      },
      {
        name: 'Medical Certificate',
        status: 'Pending'
      }
    ],
    remarks: 'Initial application submitted. Awaiting document verification.',
    amount: 500000
  },
  {
    id: 'APP005',
    schemeId: '1',
    schemeTitle: 'Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)',
    applicantName: 'Vijay Kumar',
    applicationDate: '2024-01-25',
    status: 'Rejected',
    statusDescription: 'Application rejected due to incomplete land records',
    lastUpdated: '2024-01-28',
    documents: [
      {
        name: 'Aadhaar Card',
        status: 'Verified'
      },
      {
        name: 'Land Records',
        status: 'Rejected',
        remarks: 'Land ownership documents incomplete'
      },
      {
        name: 'Bank Details',
        status: 'Verified'
      }
    ],
    remarks: 'Please resubmit with complete land ownership documents.',
    amount: 0
  }
];

export type SabhaApplicationStatus =
  | 'Pending'
  | 'Approved by Sabha'
  | 'Forwarded to District'
  | 'Rejected';

export interface SabhaApplication {
  id: string;
  beneficiaryName: string;
  scheme: string;
  status: SabhaApplicationStatus;
  submissionDate: string;
  district: string;
  village: string;
  phone: string;
  fieldOfficerRecommendation: string;
  documents: string[];
  remarks?: string;
}

export type SabhaMeetingStatus = 'Upcoming' | 'Completed' | 'Cancelled';

export interface SabhaMeeting {
  id: string;
  agenda: string;
  date: string;
  status: SabhaMeetingStatus;
  attendees?: number;
}

export interface SabhaSettings {
  emailNotifications: boolean;
  smsNotifications: boolean;
  darkMode: boolean;
  language: 'en' | 'hi';
}

export interface SabhaProfile {
  id: string;
  name: string;
  position: string;
  assignedVillage: string;
  contact: string;
  email: string;
}

export const mockSabhaApplications: SabhaApplication[] = [
  {
    id: 'SABHA-001',
    beneficiaryName: 'Rajesh Kumar',
    scheme: 'PM Awas Yojana',
    status: 'Pending',
    submissionDate: '2024-02-01',
    district: 'Ranchi',
    village: 'Rampur',
    phone: '+91-9876543210',
    fieldOfficerRecommendation: 'Verified eligibility; awaiting land document upload.',
    documents: ['Aadhaar Card', 'Income Certificate'],
    remarks: 'Follow up scheduled for 20 Feb 2024.'
  },
  {
    id: 'SABHA-002',
    beneficiaryName: 'Priya Sharma',
    scheme: 'PM Kisan Samman Nidhi',
    status: 'Approved by Sabha',
    submissionDate: '2024-01-12',
    district: 'Ranchi',
    village: 'Sundernagar',
    phone: '+91-9876001234',
    fieldOfficerRecommendation: 'All mandatory criteria satisfied. Recommended for approval.',
    documents: ['Aadhaar Card', 'Land Record', 'Bank Passbook']
  },
  {
    id: 'SABHA-003',
    beneficiaryName: 'Anil Singh',
    scheme: 'Ayushman Bharat',
    status: 'Forwarded to District',
    submissionDate: '2024-01-28',
    district: 'Hazaribagh',
    village: 'Lakshmi Nagar',
    phone: '+91-9810012345',
    fieldOfficerRecommendation: 'Medical documents verified. Forwarding for district approval.',
    documents: ['Aadhaar Card', 'Medical Certificate', 'Income Certificate']
  },
  {
    id: 'SABHA-004',
    beneficiaryName: 'Meena Devi',
    scheme: 'Skill India Mission',
    status: 'Rejected',
    submissionDate: '2024-02-10',
    district: 'Ranchi',
    village: 'Basantpur',
    phone: '+91-7001234567',
    fieldOfficerRecommendation: 'Training quota filled. Request resubmission next cycle.',
    documents: ['Aadhaar Card', 'Residence Certificate'],
    remarks: 'Not eligible in current batch.'
  }
];

export const mockSabhaMeetings: SabhaMeeting[] = [
  {
    id: 'MTG-20240115',
    agenda: 'Review PMAY Applications',
    date: '2024-01-15',
    status: 'Completed',
    attendees: 18
  },
  {
    id: 'MTG-20240205',
    agenda: 'Quarterly Beneficiary Audit',
    date: '2024-02-05',
    status: 'Upcoming',
    attendees: 22
  },
  {
    id: 'MTG-20240128',
    agenda: 'District Coordination Meeting',
    date: '2024-01-28',
    status: 'Completed',
    attendees: 15
  }
];

export const defaultSabhaSettings: SabhaSettings = {
  emailNotifications: true,
  smsNotifications: true,
  darkMode: false,
  language: 'en'
};

export const mockSabhaProfile: SabhaProfile = {
  id: 'SABHA-ADMIN-01',
  name: 'Ramesh Prasad',
  position: 'Gram Sabha Secretary',
  assignedVillage: 'Rampur',
  contact: '+91-9988776655',
  email: 'ramesh.prasad@sabha.gov.in'
};

export const monthlyProgress = [
  { month: 'Jan', applications: 42, approved: 28 },
  { month: 'Feb', applications: 48, approved: 31 },
  { month: 'Mar', applications: 51, approved: 37 },
  { month: 'Apr', applications: 57, approved: 40 },
  { month: 'May', applications: 62, approved: 44 },
  { month: 'Jun', applications: 58, approved: 41 }
];
