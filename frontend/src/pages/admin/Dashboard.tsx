import { SharedDashboardHeader } from '@/components/SharedDashboardHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useDashboard } from '@/contexts/DashboardContext';
import { useAdminAuth } from '@/hooks/useAdminAuth';
import { motion } from 'framer-motion';
import { BarChart3, CheckCircle, FileText, PieChart, TrendingUp, Users } from 'lucide-react';
import React from 'react';
import { CartesianGrid, Cell, Line, LineChart, Pie, PieChart as RechartsPieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const Dashboard: React.FC = () => {
  const { stats, reports } = useAdminAuth();
  const { notifications, applications } = useDashboard();

  const adminStats = [
    {
      title: 'Total Beneficiaries',
      value: String(stats.totalBeneficiaries || 0),
      icon: Users,
      trend: { value: 12, isPositive: true }
    },
    {
      title: 'Verified Beneficiaries',
      value: String(stats.verifiedBeneficiaries || 0),
      icon: CheckCircle,
      trend: { value: 8, isPositive: true }
    },
    {
      title: 'Pending Applications',
      value: String(stats.pendingBeneficiaries || 0),
      icon: FileText,
      trend: { value: 5, isPositive: true }
    },
    {
      title: 'Active Officers',
      value: String(stats.totalOfficers ?? 45),
      icon: BarChart3,
      trend: { value: 3, isPositive: true }
    }
  ];

  // Sample data for charts
  const monthlyData = [
    { month: 'Jan', beneficiaries: 1200, approvals: 980 },
    { month: 'Feb', beneficiaries: 1350, approvals: 1100 },
    { month: 'Mar', beneficiaries: 1180, approvals: 1050 },
    { month: 'Apr', beneficiaries: 1420, approvals: 1250 },
    { month: 'May', beneficiaries: 1380, approvals: 1200 },
    { month: 'Jun', beneficiaries: 1520, approvals: 1350 }
  ];

  const schemeData = [
    { name: 'PM Awas', value: 35, color: '#1B7431' },
    { name: 'PM Kisan', value: 28, color: '#F7B500' },
    { name: 'Ayushman Bharat', value: 22, color: '#7CC76C' },
    { name: 'Others', value: 15, color: '#6B7280' }
  ];

  const recentActivities = [
    { id: 1, action: 'Beneficiary Verified', details: 'Dharamchand Patle - PM Awas Yojana', time: '2 hours ago', status: 'success' },
    { id: 2, action: 'Application Rejected', details: 'Dharamchand Patle - PM Kisan', time: '4 hours ago', status: 'error' },
    { id: 3, action: 'New Officer Added', details: 'Field Officer - Bihar District', time: '6 hours ago', status: 'info' },
    { id: 4, action: 'Scheme Updated', details: 'PM Awas Yojana budget increased', time: '1 day ago', status: 'warning' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <SharedDashboardHeader
        title="Administration Dashboard"
        subtitle="Monitor and control the end-to-end process of scheme implementation"
      />

      <div className="max-w-7xl mx-auto p-6 space-y-8">
        {/* Welcome Section */}
        <div className="bg-[#1B7431] rounded-xl p-8 text-white shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2">
                Welcome to Admin Portal
              </h1>
              <p className="text-white/80 text-lg mb-4">
                Monitor and manage the beneficiary schemes and officers
              </p>
            </div>
            <div className="hidden md:block">
              <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                <BarChart3 className="h-10 w-10 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {adminStats.map((stat) => (
            <motion.div key={stat.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <Card className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600 mb-1">{stat.title}</p>
                      <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                      {stat.trend && (
                        <p className={`text-sm flex items-center gap-1 ${stat.trend.isPositive ? 'text-green-600' : 'text-red-600'}`}>
                          <TrendingUp className="h-4 w-4" />
                          {stat.trend.value}% from last month
                        </p>
                      )}
                    </div>
                    <div className="bg-[#1B7431]/10 p-3 rounded-xl">
                      <stat.icon className="h-6 w-6 text-[#1B7431]" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <Card className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-xl font-bold text-gray-900">
                  <TrendingUp className="h-6 w-6 text-[#1B7431]" />
                  Monthly Trends
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis dataKey="month" stroke="#6B7280" fontSize={12} />
                    <YAxis stroke="#6B7280" fontSize={12} />
                    <Tooltip />
                    <Line type="monotone" dataKey="beneficiaries" stroke="#1B7431" strokeWidth={3} dot={{ r: 4 }} />
                    <Line type="monotone" dataKey="approvals" stroke="#F7B500" strokeWidth={3} dot={{ r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <Card className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-xl font-bold text-gray-900">
                  <PieChart className="h-6 w-6 text-[#F7B500]" />
                  Scheme Distribution
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <ResponsiveContainer width="100%" height={300}>
                  <RechartsPieChart>
                    <Pie data={schemeData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={5} dataKey="value">
                      {schemeData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                    </Pie>
                    <Tooltip />
                  </RechartsPieChart>
                </ResponsiveContainer>
                <div className="flex flex-wrap justify-center gap-4 mt-4">
                  {schemeData.map((item, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                      <span className="text-sm text-gray-600">{item.name}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Recent Activities */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <Card className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100">
            <CardHeader>
              <CardTitle className="text-xl font-bold text-gray-900">Recent Activities</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className={`w-3 h-3 rounded-full ${activity.status === 'success' ? 'bg-green-500' : activity.status === 'error' ? 'bg-red-500' : activity.status === 'warning' ? 'bg-yellow-500' : 'bg-blue-500'}`} />
                      <div>
                        <p className="font-semibold text-gray-900">{activity.action}</p>
                        <p className="text-sm text-gray-600">{activity.details}</p>
                      </div>
                    </div>
                    <span className="text-sm text-gray-500">{activity.time}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;