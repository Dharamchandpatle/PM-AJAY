import { SharedDashboardHeader } from '@/components/SharedDashboardHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useDashboard } from '@/contexts/DashboardContext';
import { motion } from 'framer-motion';
import { CheckCircle, Clock, FileText, Send } from 'lucide-react';
import React from 'react';
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const Dashboard: React.FC = () => {
  const { notifications, applications } = useDashboard();

  // Mock stats for sabha dashboard
  const sabhaStats = [
    {
      title: 'Total Applications',
      value: '245',
      icon: FileText,
      trend: { value: 15, isPositive: true },
    },
    {
      title: 'Pending Verifications',
      value: '23',
      icon: Clock,
      trend: { value: 5, isPositive: false },
    },
    {
      title: 'Approved by Sabha',
      value: '189',
      icon: CheckCircle,
      trend: { value: 12, isPositive: true },
    },
    {
      title: 'Forwarded to District',
      value: '33',
      icon: Send,
      trend: { value: 3, isPositive: true },
    },
  ];

  // Mock monthly data for sabha dashboard
  const monthlyData = [
    { month: 'Jan', applications: 45, approvals: 38 },
    { month: 'Feb', applications: 52, approvals: 44 },
    { month: 'Mar', applications: 48, approvals: 41 },
    { month: 'Apr', applications: 61, approvals: 53 },
    { month: 'May', applications: 55, approvals: 49 },
    { month: 'Jun', applications: 67, approvals: 58 }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <SharedDashboardHeader title="Sabha Dashboard" subtitle="Overview of Gram Sabha activities and applications" />

      <div className="max-w-7xl mx-auto p-6 space-y-8">
        {/* Welcome Section */}
        <div className="bg-[#1B7431] rounded-xl p-8 text-white shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2">
                Welcome to Gram Sabha Portal
              </h1>
              <p className="text-white/80 text-lg mb-4">
                Monitor and manage beneficiary applications at the village level
              </p>
            </div>
            <div className="hidden md:block">
              <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                <FileText className="h-10 w-10 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {sabhaStats.map((stat, index) => (
            <motion.div key={stat.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: index * 0.1 }}>
              <Card className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600 mb-1">{stat.title}</p>
                      <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                      {stat.trend && (
                        <p className={`text-sm flex items-center gap-1 ${stat.trend.isPositive ? 'text-green-600' : 'text-red-600'}`}>
                          <Send className="h-4 w-4" />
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

        {/* Monthly Progress Chart */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4 }}>
          <Card className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100">
            <CardHeader>
              <CardTitle className="text-xl font-bold text-gray-900 text-center">Monthly Progress</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <ResponsiveContainer width="100%" height={350}>
                <LineChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                    color: 'hsl(var(--card-foreground))',
                  }}
                />
                <Line type="monotone" dataKey="applications" stroke="hsl(var(--primary))" strokeWidth={3} name="Applications" dot={{ fill: 'hsl(var(--primary))', strokeWidth: 2, r: 4 }} activeDot={{ r: 6, stroke: 'hsl(var(--primary))', strokeWidth: 2 }} />
                <Line type="monotone" dataKey="approved" stroke="hsl(var(--success))" strokeWidth={3} name="Approved" dot={{ fill: 'hsl(var(--success))', strokeWidth: 2, r: 4 }} activeDot={{ r: 6, stroke: 'hsl(var(--success))', strokeWidth: 2 }} />
              </LineChart>
            </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent Activities */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.6 }}>
          <Card className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Recent Activities</h2>
              <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border border-border rounded-xl hover:bg-muted/50 transition-colors">
                    <div>
                      <p className="font-semibold text-foreground">Application approved for Dharamchand Patle</p>
                      <p className="text-sm text-muted-foreground">PM Awas Yojana • 2 hours ago</p>
                    </div>
                    <span className="px-3 py-1 bg-success/20 text-success rounded-full text-xs font-medium border border-success/30">Approved</span>
                  </div>
                  <div className="flex items-center justify-between p-4 border border-border rounded-xl hover:bg-muted/50 transition-colors">
                    <div>
                      <p className="font-semibold text-foreground">New application received from Dharamchand Patle</p>
                      <p className="text-sm text-muted-foreground">PM Kisan • 4 hours ago</p>
                    </div>
                    <span className="px-3 py-1 bg-accent/20 text-accent-foreground rounded-full text-xs font-medium border border-accent/30">Pending</span>
                  </div>
                  <div className="flex items-center justify-between p-4 border border-border rounded-xl hover:bg-muted/50 transition-colors">
                    <div>
                      <p className="font-semibold text-foreground">Application forwarded to district for Dharamchand Patle</p>
                      <p className="text-sm text-muted-foreground">Ayushman Bharat • 1 day ago</p>
                    </div>
                    <span className="px-3 py-1 bg-primary/20 text-primary rounded-full text-xs font-medium border border-primary/30">Forwarded</span>
                  </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;