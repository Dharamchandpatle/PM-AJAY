export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  date: string;
  read: boolean;
  actionUrl?: string;
}

export const mockNotifications: Notification[] = [
  {
    id: 'NOT001',
    title: 'Application Approved',
    message: 'Your PM-KISAN application has been approved. ₹6,000 will be credited to your account within 7 working days.',
    type: 'success',
    date: '2024-02-20',
    read: false,
    actionUrl: '/citizen/applications'
  },
  {
    id: 'NOT002',
    title: 'Document Verification Required',
    message: 'Additional documents required for your PMAY application. Please submit property ownership documents within 15 days.',
    type: 'warning',
    date: '2024-02-25',
    read: false,
    actionUrl: '/citizen/applications'
  },
  {
    id: 'NOT003',
    title: 'Training Program Started',
    message: 'Your PMKVY training program has been scheduled to start next month. Check your email for detailed schedule.',
    type: 'info',
    date: '2024-02-15',
    read: true,
    actionUrl: '/citizen/applications'
  },
  {
    id: 'NOT004',
    title: 'Health Card Issued',
    message: 'Your Ayushman Bharat health card has been issued successfully. You can now avail cashless treatment at empaneled hospitals.',
    type: 'success',
    date: '2024-02-05',
    read: true,
    actionUrl: '/citizen/profile'
  },
  {
    id: 'NOT005',
    title: 'New Scheme Available',
    message: 'A new skill development scheme is now available in your area. Check eligibility and apply before the deadline.',
    type: 'info',
    date: '2024-02-10',
    read: true,
    actionUrl: '/citizen/schemes'
  },
  {
    id: 'NOT006',
    title: 'Application Rejected',
    message: 'Your Mid-Day Meal Scheme application was rejected due to income criteria. Please review the eligibility requirements.',
    type: 'error',
    date: '2024-02-22',
    read: true,
    actionUrl: '/citizen/applications'
  },
  {
    id: 'NOT007',
    title: 'Profile Update Required',
    message: 'Please update your profile information to continue receiving scheme benefits. Some details are missing or outdated.',
    type: 'warning',
    date: '2024-02-18',
    read: false,
    actionUrl: '/citizen/profile'
  },
  {
    id: 'NOT008',
    title: 'Payment Processed',
    message: '₹30,000 has been credited to your account under the PMAY scheme. Check your bank statement for details.',
    type: 'success',
    date: '2024-02-12',
    read: true,
    actionUrl: '/citizen/applications'
  }
];