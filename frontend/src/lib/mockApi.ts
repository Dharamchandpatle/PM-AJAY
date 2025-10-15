/**
 * Mock API Layer for PM-AJAY (GIA) System
 * 
 * Simulates backend API with localStorage persistence
 * Features: Realistic latency (300-700ms), 10% failure rate on selected endpoints
 */

// Utility: Simulate network latency
const delay = (ms: number = Math.random() * 400 + 300) => 
  new Promise(resolve => setTimeout(resolve, ms));

// Utility: Simulate occasional failures (10% chance)
const maybeFailure = (endpoint: string) => {
  if (Math.random() < 0.1) {
    throw new Error(`Transient failure on ${endpoint}. Please retry.`);
  }
};

// Type definitions
export type UserRole = 'citizen' | 'advocate' | 'admin';

export interface User {
  id: string;
  username: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  aadhaar?: string;
  district?: string;
  state?: string;
  createdAt: string;
}

export interface Application {
  id: string;
  userId: string;
  applicantName: string;
  aadhaar: string;
  phone: string;
  email: string;
  district: string;
  state: string;
  scheme: string;
  income: number;
  familySize: number;
  documents: string[];
  status: 'draft' | 'submitted' | 'under_review' | 'verified' | 'approved' | 'rejected' | 'payment_processing' | 'completed';
  mlScore?: number;
  mlExplanation?: string;
  verifiedBy?: string;
  verifiedAt?: string;
  geoLocation?: { lat: number; lng: number };
  submittedAt: string;
  updatedAt: string;
  feedback?: string;
  sentiment?: 'positive' | 'neutral' | 'negative';
}

export interface Payment {
  id: string;
  applicationId: string;
  amount: number;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  transactionId?: string;
  initiatedBy: string;
  initiatedAt: string;
  completedAt?: string;
  failureReason?: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  createdAt: string;
}

// Initialize seed data
export function initializeSeedData() {
  if (localStorage.getItem('pm_ajay_initialized')) return;

  const users: User[] = [
    {
      id: 'user_citizen_1',
      username: 'ram.kumar',
      name: 'Ram Kumar',
      email: 'ram.kumar@example.com',
      phone: '9876543210',
      role: 'citizen',
      aadhaar: '1234-5678-9012',
      district: 'Patna',
      state: 'Bihar',
      createdAt: new Date('2024-01-15').toISOString(),
    },
    {
      id: 'user_citizen_2',
      username: 'priya.sharma',
      name: 'Priya Sharma',
      email: 'priya.sharma@example.com',
      phone: '9876543211',
      role: 'citizen',
      aadhaar: '2345-6789-0123',
      district: 'Jaipur',
      state: 'Rajasthan',
      createdAt: new Date('2024-02-10').toISOString(),
    },
    {
      id: 'user_advocate_1',
      username: 'field.officer1',
      name: 'Suresh Verma',
      email: 'suresh.verma@gov.in',
      phone: '9876543212',
      role: 'advocate',
      district: 'Patna',
      state: 'Bihar',
      createdAt: new Date('2023-12-01').toISOString(),
    },
    {
      id: 'user_admin_1',
      username: 'admin',
      name: 'Admin User',
      email: 'admin@gov.in',
      phone: '9876543213',
      role: 'admin',
      createdAt: new Date('2023-01-01').toISOString(),
    },
  ];

  const applications: Application[] = [
    {
      id: 'app_001',
      userId: 'user_citizen_1',
      applicantName: 'Ram Kumar',
      aadhaar: '1234-5678-9012',
      phone: '9876543210',
      email: 'ram.kumar@example.com',
      district: 'Patna',
      state: 'Bihar',
      scheme: 'PM-KISAN',
      income: 45000,
      familySize: 5,
      documents: ['aadhaar.pdf', 'income_cert.pdf', 'land_records.pdf'],
      status: 'verified',
      mlScore: 87,
      mlExplanation: 'High eligibility: Low income, rural location, family size above threshold',
      verifiedBy: 'user_advocate_1',
      verifiedAt: new Date('2024-10-05').toISOString(),
      geoLocation: { lat: 25.5941, lng: 85.1376 },
      submittedAt: new Date('2024-10-01').toISOString(),
      updatedAt: new Date('2024-10-05').toISOString(),
    },
    {
      id: 'app_002',
      userId: 'user_citizen_1',
      applicantName: 'Ram Kumar',
      aadhaar: '1234-5678-9012',
      phone: '9876543210',
      email: 'ram.kumar@example.com',
      district: 'Patna',
      state: 'Bihar',
      scheme: 'Ayushman Bharat',
      income: 45000,
      familySize: 5,
      documents: ['aadhaar.pdf', 'bpl_card.pdf'],
      status: 'approved',
      mlScore: 92,
      mlExplanation: 'Very high eligibility: BPL category, chronic health conditions',
      submittedAt: new Date('2024-09-20').toISOString(),
      updatedAt: new Date('2024-10-08').toISOString(),
    },
    {
      id: 'app_003',
      userId: 'user_citizen_2',
      applicantName: 'Priya Sharma',
      aadhaar: '2345-6789-0123',
      phone: '9876543211',
      email: 'priya.sharma@example.com',
      district: 'Jaipur',
      state: 'Rajasthan',
      scheme: 'PM-AWAS',
      income: 95000,
      familySize: 4,
      documents: ['aadhaar.pdf', 'income_cert.pdf'],
      status: 'under_review',
      mlScore: 68,
      mlExplanation: 'Moderate eligibility: Income slightly above threshold, urban location',
      submittedAt: new Date('2024-10-10').toISOString(),
      updatedAt: new Date('2024-10-11').toISOString(),
    },
    {
      id: 'app_004',
      userId: 'user_citizen_2',
      applicantName: 'Priya Sharma',
      aadhaar: '2345-6789-0123',
      phone: '9876543211',
      email: 'priya.sharma@example.com',
      district: 'Jaipur',
      state: 'Rajasthan',
      scheme: 'Ujjwala Yojana',
      income: 95000,
      familySize: 4,
      documents: ['aadhaar.pdf', 'address_proof.pdf'],
      status: 'submitted',
      submittedAt: new Date('2024-10-12').toISOString(),
      updatedAt: new Date('2024-10-12').toISOString(),
    },
  ];

  const payments: Payment[] = [
    {
      id: 'pay_001',
      applicationId: 'app_002',
      amount: 5000,
      status: 'completed',
      transactionId: 'DBT2024100800123',
      initiatedBy: 'user_admin_1',
      initiatedAt: new Date('2024-10-08').toISOString(),
      completedAt: new Date('2024-10-08T12:30:00').toISOString(),
    },
  ];

  const notifications: Notification[] = [
    {
      id: 'notif_001',
      userId: 'user_citizen_1',
      title: 'Application Approved',
      message: 'Your Ayushman Bharat application (app_002) has been approved!',
      type: 'success',
      read: false,
      createdAt: new Date('2024-10-08').toISOString(),
    },
    {
      id: 'notif_002',
      userId: 'user_citizen_1',
      title: 'Verification Complete',
      message: 'Your PM-KISAN application (app_001) has been verified by field officer.',
      type: 'info',
      read: true,
      createdAt: new Date('2024-10-05').toISOString(),
    },
    {
      id: 'notif_003',
      userId: 'user_advocate_1',
      title: 'New Application Assigned',
      message: 'Application app_003 has been assigned for your verification.',
      type: 'info',
      read: false,
      createdAt: new Date('2024-10-11').toISOString(),
    },
  ];

  localStorage.setItem('pm_ajay_users', JSON.stringify(users));
  localStorage.setItem('pm_ajay_applications', JSON.stringify(applications));
  localStorage.setItem('pm_ajay_payments', JSON.stringify(payments));
  localStorage.setItem('pm_ajay_notifications', JSON.stringify(notifications));
  localStorage.setItem('pm_ajay_initialized', 'true');
}

// Auth API
export const authApi = {
  async login(payload: { username: string; password: string; role: UserRole }): Promise<User> {
    await delay();
    const users: User[] = JSON.parse(localStorage.getItem('pm_ajay_users') || '[]');
    const user = users.find(u => u.username === payload.username && u.role === payload.role);
    
    if (!user) {
      throw new Error('Invalid credentials or role');
    }
    
    localStorage.setItem('pm_ajay_current_user', JSON.stringify(user));
    return user;
  },

  async register(payload: Omit<User, 'id' | 'createdAt'>): Promise<User> {
    await delay();
    const users: User[] = JSON.parse(localStorage.getItem('pm_ajay_users') || '[]');
    
    if (users.some(u => u.username === payload.username)) {
      throw new Error('Username already exists');
    }
    
    const newUser: User = {
      ...payload,
      id: `user_${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    
    users.push(newUser);
    localStorage.setItem('pm_ajay_users', JSON.stringify(users));
    localStorage.setItem('pm_ajay_current_user', JSON.stringify(newUser));
    return newUser;
  },

  async getCurrentUser(): Promise<User | null> {
    const user = localStorage.getItem('pm_ajay_current_user');
    return user ? JSON.parse(user) : null;
  },

  async logout(): Promise<void> {
    localStorage.removeItem('pm_ajay_current_user');
  },
};

// Applications API
export const applicationsApi = {
  async create(payload: Omit<Application, 'id' | 'submittedAt' | 'updatedAt' | 'status'>): Promise<Application> {
    await delay();
    maybeFailure('applications.create');
    
    const applications: Application[] = JSON.parse(localStorage.getItem('pm_ajay_applications') || '[]');
    
    const newApplication: Application = {
      ...payload,
      id: `app_${Date.now()}`,
      status: 'submitted',
      submittedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    applications.push(newApplication);
    localStorage.setItem('pm_ajay_applications', JSON.stringify(applications));
    
    // Create notification for admin
    await notificationsApi.create({
      userId: 'user_admin_1',
      title: 'New Application Submitted',
      message: `Application ${newApplication.id} submitted by ${newApplication.applicantName}`,
      type: 'info',
    });
    
    return newApplication;
  },

  async list(filters?: { userId?: string; status?: string; state?: string; district?: string }): Promise<Application[]> {
    await delay();
    let applications: Application[] = JSON.parse(localStorage.getItem('pm_ajay_applications') || '[]');
    
    if (filters?.userId) {
      applications = applications.filter(app => app.userId === filters.userId);
    }
    if (filters?.status) {
      applications = applications.filter(app => app.status === filters.status);
    }
    if (filters?.state) {
      applications = applications.filter(app => app.state === filters.state);
    }
    if (filters?.district) {
      applications = applications.filter(app => app.district === filters.district);
    }
    
    return applications.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
  },

  async get(id: string): Promise<Application> {
    await delay();
    const applications: Application[] = JSON.parse(localStorage.getItem('pm_ajay_applications') || '[]');
    const application = applications.find(app => app.id === id);
    
    if (!application) {
      throw new Error('Application not found');
    }
    
    return application;
  },

  async update(id: string, payload: Partial<Application>): Promise<Application> {
    await delay();
    const applications: Application[] = JSON.parse(localStorage.getItem('pm_ajay_applications') || '[]');
    const index = applications.findIndex(app => app.id === id);
    
    if (index === -1) {
      throw new Error('Application not found');
    }
    
    applications[index] = {
      ...applications[index],
      ...payload,
      updatedAt: new Date().toISOString(),
    };
    
    localStorage.setItem('pm_ajay_applications', JSON.stringify(applications));
    return applications[index];
  },
};

// ML Scoring API
export const mlApi = {
  async scoreApplication(application: Application): Promise<{ score: number; explanation: string }> {
    await delay();
    
    // Deterministic pseudo-scoring based on application data
    let score = 50;
    const factors: string[] = [];
    
    // Income factor
    if (application.income < 50000) {
      score += 25;
      factors.push('Low income category');
    } else if (application.income < 100000) {
      score += 15;
      factors.push('Moderate income');
    } else {
      score -= 10;
      factors.push('Higher income bracket');
    }
    
    // Family size factor
    if (application.familySize >= 5) {
      score += 15;
      factors.push('Large family size');
    } else if (application.familySize >= 3) {
      score += 10;
      factors.push('Moderate family size');
    }
    
    // Rural/urban (based on state patterns)
    if (['Bihar', 'Uttar Pradesh', 'Madhya Pradesh'].includes(application.state)) {
      score += 10;
      factors.push('Rural area priority');
    }
    
    // Document completeness
    if (application.documents.length >= 3) {
      score += 5;
      factors.push('Complete documentation');
    }
    
    score = Math.min(100, Math.max(0, score));
    
    const explanation = `Eligibility Score: ${score}/100. Key factors: ${factors.join(', ')}. SHAP-like explanation: Income weight (40%), Family size (30%), Location (20%), Documentation (10%).`;
    
    return { score, explanation };
  },
};

// Payments API
export const paymentsApi = {
  async trigger(applicationId: string, amount: number, initiatedBy: string): Promise<Payment> {
    await delay();
    maybeFailure('payments.trigger');
    
    const payments: Payment[] = JSON.parse(localStorage.getItem('pm_ajay_payments') || '[]');
    
    const newPayment: Payment = {
      id: `pay_${Date.now()}`,
      applicationId,
      amount,
      status: 'processing',
      initiatedBy,
      initiatedAt: new Date().toISOString(),
    };
    
    payments.push(newPayment);
    localStorage.setItem('pm_ajay_payments', JSON.stringify(payments));
    
    // Update application status
    await applicationsApi.update(applicationId, { status: 'payment_processing' });
    
    // Simulate DBT processing (2 seconds delay, 90% success rate)
    setTimeout(async () => {
      const success = Math.random() > 0.1;
      const updatedPayments: Payment[] = JSON.parse(localStorage.getItem('pm_ajay_payments') || '[]');
      const paymentIndex = updatedPayments.findIndex(p => p.id === newPayment.id);
      
      if (paymentIndex !== -1) {
        if (success) {
          updatedPayments[paymentIndex].status = 'completed';
          updatedPayments[paymentIndex].transactionId = `DBT${Date.now()}`;
          updatedPayments[paymentIndex].completedAt = new Date().toISOString();
          await applicationsApi.update(applicationId, { status: 'completed' });
          
          // Notify applicant
          const app = await applicationsApi.get(applicationId);
          await notificationsApi.create({
            userId: app.userId,
            title: 'Payment Successful',
            message: `Your payment of ₹${amount} has been processed successfully.`,
            type: 'success',
          });
        } else {
          updatedPayments[paymentIndex].status = 'failed';
          updatedPayments[paymentIndex].failureReason = 'Bank account validation failed';
          await applicationsApi.update(applicationId, { status: 'approved' });
        }
        
        localStorage.setItem('pm_ajay_payments', JSON.stringify(updatedPayments));
      }
    }, 2000);
    
    return newPayment;
  },

  async list(applicationId?: string): Promise<Payment[]> {
    await delay();
    let payments: Payment[] = JSON.parse(localStorage.getItem('pm_ajay_payments') || '[]');
    
    if (applicationId) {
      payments = payments.filter(p => p.applicationId === applicationId);
    }
    
    return payments.sort((a, b) => new Date(b.initiatedAt).getTime() - new Date(a.initiatedAt).getTime());
  },

  async get(id: string): Promise<Payment> {
    await delay();
    const payments: Payment[] = JSON.parse(localStorage.getItem('pm_ajay_payments') || '[]');
    const payment = payments.find(p => p.id === id);
    
    if (!payment) {
      throw new Error('Payment not found');
    }
    
    return payment;
  },
};

// Notifications API
export const notificationsApi = {
  async create(payload: Omit<Notification, 'id' | 'read' | 'createdAt'>): Promise<Notification> {
    const notifications: Notification[] = JSON.parse(localStorage.getItem('pm_ajay_notifications') || '[]');
    
    const newNotification: Notification = {
      ...payload,
      id: `notif_${Date.now()}`,
      read: false,
      createdAt: new Date().toISOString(),
    };
    
    notifications.push(newNotification);
    localStorage.setItem('pm_ajay_notifications', JSON.stringify(notifications));
    return newNotification;
  },

  async list(userId: string): Promise<Notification[]> {
    await delay();
    const notifications: Notification[] = JSON.parse(localStorage.getItem('pm_ajay_notifications') || '[]');
    return notifications
      .filter(n => n.userId === userId)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  },

  async markRead(id: string): Promise<void> {
    const notifications: Notification[] = JSON.parse(localStorage.getItem('pm_ajay_notifications') || '[]');
    const notification = notifications.find(n => n.id === id);
    
    if (notification) {
      notification.read = true;
      localStorage.setItem('pm_ajay_notifications', JSON.stringify(notifications));
    }
  },

  async markAllRead(userId: string): Promise<void> {
    const notifications: Notification[] = JSON.parse(localStorage.getItem('pm_ajay_notifications') || '[]');
    notifications.forEach(n => {
      if (n.userId === userId) {
        n.read = true;
      }
    });
    localStorage.setItem('pm_ajay_notifications', JSON.stringify(notifications));
  },
};

// Feedback/Sentiment API
export const feedbackApi = {
  analyzeSentiment(text: string): 'positive' | 'neutral' | 'negative' {
    const lowerText = text.toLowerCase();
    
    const positiveWords = ['good', 'great', 'excellent', 'happy', 'satisfied', 'wonderful', 'amazing', 'helpful', 'thank', 'appreciate'];
    const negativeWords = ['bad', 'poor', 'terrible', 'unhappy', 'dissatisfied', 'worst', 'horrible', 'useless', 'frustrated', 'angry'];
    
    const positiveCount = positiveWords.filter(word => lowerText.includes(word)).length;
    const negativeCount = negativeWords.filter(word => lowerText.includes(word)).length;
    
    if (positiveCount > negativeCount) return 'positive';
    if (negativeCount > positiveCount) return 'negative';
    return 'neutral';
  },

  async submitFeedback(applicationId: string, feedback: string): Promise<void> {
    await delay();
    const sentiment = this.analyzeSentiment(feedback);
    await applicationsApi.update(applicationId, { feedback, sentiment });
  },
};

// Initialize on import
initializeSeedData();
