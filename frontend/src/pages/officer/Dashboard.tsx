import { SharedDashboardHeader } from '@/components/SharedDashboardHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useDashboard } from '@/contexts/DashboardContext';
import useOfficerAuth from '@/hooks/useOfficerAuth';
import { motion } from 'framer-motion';
import { Bell, FileText, TrendingUp, Users } from 'lucide-react';
import React from 'react';
import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const Dashboard: React.FC = () => {
  const { stats, monthly, activities, verificationOutcome, schemeBreakdown } = useOfficerAuth();
  const { notifications, applications } = useDashboard();

  const verificationSummaryData = verificationOutcome.map((item: { name: string; value: number }) => ({ name: item.name, value: item.value }));
  const schemeBreakdownData = schemeBreakdown.map((item: { name: string; value: number }) => ({ name: item.name, value: item.value }));

  const officerStats = [
    {
      title: 'Total Applications',
      value: String(stats.totalApplications || 0),
      icon: FileText,
      trend: { value: 12, isPositive: true }
    },
    {
      title: 'Verified Beneficiaries',
      value: String(stats.verifiedBeneficiaries || 0),
      icon: Users,
      trend: { value: 8, isPositive: true }
    },
    {
      title: 'Pending Verifications',
      value: String(stats.pendingVerifications || 0),
      icon: Bell,
      trend: { value: 3, isPositive: false }
    },
    {
      title: 'Monthly Approvals',
      value: String(monthly?.[monthly.length - 1]?.approvals ?? 0),
      icon: TrendingUp,
      trend: { value: 15, isPositive: true }
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <SharedDashboardHeader title="Field Officer Dashboard" subtitle="Monitor beneficiary verification and application progress" />

      <div className="max-w-7xl mx-auto p-6 space-y-8">
        {/* Welcome Header */}
        <div className="bg-[#1B7431] rounded-xl p-8 text-white shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2">
                Welcome back, Officer!
              </h1>
              <p className="text-white/80 text-lg mb-4">
                Monitor beneficiary verification and application progress
              </p>
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <span>{stats.verifiedBeneficiaries || 0} Verified</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                  <span>{stats.pendingVerifications || 0} Pending</span>
                </div>
              </div>
            </div>
            <div className="hidden md:block">
              <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                <Users className="h-10 w-10 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {officerStats.map((stat, index) => (
            <motion.div key={index} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <Card className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600 mb-1">{stat.title}</p>
                      <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                      <div className="flex items-center mt-2">
                        <span className={`text-xs font-medium ${stat.trend.isPositive ? 'text-green-600' : 'text-red-600'}`}>
                          {stat.trend.isPositive ? '+' : ''}{stat.trend.value}%
                        </span>
                        <span className="text-xs text-gray-500 ml-1">vs last month</span>
                      </div>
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

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <Card className="lg:col-span-2 bg-white rounded-xl shadow-md border border-gray-100">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-xl font-bold text-gray-900">Monthly Verification Trend</CardTitle>
                  <p className="text-sm text-gray-600 mt-1">Verified vs approvals over the last 6 months</p>
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-[#1B7431] rounded-full"></div>
                    <span className="text-gray-600">Verified</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-[#F7B500] rounded-full"></div>
                    <span className="text-gray-600">Approved</span>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={monthly}>
                  <defs>
                    <linearGradient id="colorVerified" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#1B7431" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#1B7431" stopOpacity={0.05} />
                    </linearGradient>
                    <linearGradient id="colorApprovals" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#F7B500" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#F7B500" stopOpacity={0.05} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="month" stroke="#6B7280" fontSize={12} />
                  <YAxis stroke="#6B7280" fontSize={12} />
                  <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #E5E7EB',
                      borderRadius: '8px',
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                    }}
                  />
                  <Area type="monotone" dataKey="verified" stroke="#1B7431" fill="url(#colorVerified)" strokeWidth={2} />
                  <Area type="monotone" dataKey="approvals" stroke="#F7B500" fill="url(#colorApprovals)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="bg-white rounded-xl shadow-md border border-gray-100">
            <CardHeader className="pb-4">
              <CardTitle className="text-xl font-bold text-gray-900">Scheme Distribution</CardTitle>
              <p className="text-sm text-gray-600 mt-1">Beneficiaries by scheme type</p>
            </CardHeader>
            <CardContent className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={schemeBreakdownData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200" />
                  <XAxis
                    dataKey="name"
                    tick={{ fontSize: 11, fill: '#6B7280' }}
                    angle={-45}
                    textAnchor="end"
                    height={80}
                  />
                  <YAxis tick={{ fontSize: 12, fill: '#6B7280' }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #E5E7EB',
                      borderRadius: '8px',
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                    }}
                  />
                  <Bar dataKey="value" fill="#1B7431" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="bg-white rounded-xl shadow-md border border-gray-100">
            <CardHeader className="pb-4">
              <CardTitle className="text-xl font-bold text-gray-900">Verification Outcome</CardTitle>
              <p className="text-sm text-gray-600 mt-1">Status distribution for current quarter</p>
            </CardHeader>
            <CardContent className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={verificationSummaryData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200" />
                  <XAxis
                    dataKey="name"
                    tick={{ fontSize: 12, fill: '#6B7280' }}
                  />
                  <YAxis tick={{ fontSize: 12, fill: '#6B7280' }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #E5E7EB',
                      borderRadius: '8px',
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                    }}
                  />
                  <Bar dataKey="value" fill="#F7B500" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="bg-white rounded-xl shadow-md border border-gray-100">
            <CardHeader className="pb-4">
              <CardTitle className="text-xl font-bold text-gray-900">Recent Verification Activity</CardTitle>
              <p className="text-sm text-gray-600 mt-1">Latest field actions and updates</p>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="border-gray-200 hover:bg-gray-50">
                      <TableHead className="text-gray-700 font-semibold">Beneficiary</TableHead>
                      <TableHead className="text-gray-700 font-semibold">Action</TableHead>
                      <TableHead className="text-gray-700 font-semibold">Scheme</TableHead>
                      <TableHead className="text-gray-700 font-semibold">Date</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {activities.slice(0, 6).map((activity: { id: string; beneficiaryName: string; action: string; scheme: string; timestamp: string }) => (
                      <TableRow key={activity.id} className="border-gray-200 hover:bg-gray-50">
                        <TableCell className="font-medium text-gray-900">{activity.beneficiaryName}</TableCell>
                        <TableCell>
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            activity.action === 'Verified' ? 'bg-green-100 text-green-800' :
                            activity.action === 'Rejected' ? 'bg-red-100 text-red-800' :
                            'bg-yellow-100 text-yellow-800'
                          }`}>
                            {activity.action}
                          </span>
                        </TableCell>
                        <TableCell className="text-gray-600">{activity.scheme}</TableCell>
                        <TableCell className="text-gray-600 text-sm">
                          {new Date(activity.timestamp).toLocaleDateString()}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500">
            Last synchronised: {new Date(stats.lastSync).toLocaleString()}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
