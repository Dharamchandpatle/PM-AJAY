import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { useDashboard } from '@/contexts/DashboardContext';
import {
  AlertCircle,
  Bell,
  CheckCircle,
  Clock,
  Info
} from 'lucide-react';
import React from 'react';

const Notifications: React.FC = () => {
  const { notifications } = useDashboard();

  const dummyNotifications = [
    {
      id: '1',
      title: 'Application Approved',
      message: 'Your PM-KISAN application has been approved. Funds will be credited to your account within 7 working days.',
      date: '2025-10-15',
      type: 'success' as const,
      icon: CheckCircle
    },
    {
      id: '2',
      title: 'New Scheme Available',
      message: 'PM-AWAS Yojana applications are now open for your district. Check your eligibility and apply now.',
      date: '2025-10-14',
      type: 'info' as const,
      icon: Info
    },
    {
      id: '3',
      title: 'Document Verification Required',
      message: 'Please upload your income certificate for PMAY application verification. This is required to process your application.',
      date: '2025-10-12',
      type: 'warning' as const,
      icon: Clock
    },
    {
      id: '4',
      title: 'Application Rejected',
      message: 'Your application for PM-JAY scheme was rejected due to incomplete documentation. Please resubmit with all required documents.',
      date: '2025-10-10',
      type: 'error' as const,
      icon: AlertCircle
    },
    {
      id: '5',
      title: 'Scheme Deadline Extended',
      message: 'The deadline for PM-SYM scheme applications has been extended to December 31, 2025.',
      date: '2025-10-08',
      type: 'info' as const,
      icon: Bell
    }
  ];

  const getNotificationStyle = (type: string) => {
    switch (type) {
      case 'success':
        return 'bg-green-50 border-green-200';
      case 'warning':
        return 'bg-yellow-50 border-yellow-200';
      case 'error':
        return 'bg-red-50 border-red-200';
      default:
        return 'bg-blue-50 border-blue-200';
    }
  };

  const getIconColor = (type: string) => {
    switch (type) {
      case 'success':
        return 'text-green-600';
      case 'warning':
        return 'text-yellow-600';
      case 'error':
        return 'text-red-600';
      default:
        return 'text-blue-600';
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
        <h1 className="text-3xl font-bold text-gray-900">Notifications</h1>
        <p className="text-gray-600 mt-2">Stay updated with your application status and scheme information</p>
      </div>

      <div className="space-y-4">
        {dummyNotifications.map((notification) => (
          <Card key={notification.id} className={`rounded-xl shadow-md border ${getNotificationStyle(notification.type)}`}>
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className={`p-2 rounded-lg bg-white shadow-sm`}>
                  <notification.icon className={`h-5 w-5 ${getIconColor(notification.type)}`} />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{notification.title}</h3>
                    <Badge variant="outline" className="text-xs">
                      {new Date(notification.date).toLocaleDateString()}
                    </Badge>
                  </div>
                  <p className="text-gray-700 leading-relaxed">{notification.message}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {dummyNotifications.length === 0 && (
        <Card className="bg-white rounded-xl shadow-md border border-gray-100">
          <CardContent className="p-12 text-center">
            <Bell className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No notifications yet</h3>
            <p className="text-gray-500">You'll receive notifications about your applications and new schemes here.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default Notifications;
