import { GlassCard } from "@/components/GlassCard";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAdminAuth } from "@/hooks/useAdminAuth";
import { motion } from "framer-motion";
import { BarChart3, Download, FileText, PieChart, TrendingUp } from "lucide-react";
import { useState } from "react";
import {
    Area,
    AreaChart,
    Bar,
    BarChart,
    CartesianGrid,
    Cell,
    Pie,
    PieChart as RechartsPieChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis
} from "recharts";

const Reports = () => {
  const { reports, beneficiaries, schemes, officers, gramSabhas, stats } = useAdminAuth();
  const [timeRange, setTimeRange] = useState("6months");
  const [reportType, setReportType] = useState("overview");

  // Calculate metrics from data
  const totalApplications = beneficiaries.length;
  const approvedApplications = beneficiaries.filter(b => b.status === "Verified").length;
  const approvalRate = Math.round((approvedApplications / totalApplications) * 100);
  const avgProcessingTime = "3.2 days";
  const activeSchemes = schemes.filter(s => s.status === "Active").length;

  // Sample data for different charts
  const monthlyApplications = [
    { month: "Jan", applications: 1200, approved: 980, rejected: 120 },
    { month: "Feb", applications: 1350, approved: 1100, rejected: 150 },
    { month: "Mar", applications: 1180, approved: 1050, rejected: 100 },
    { month: "Apr", applications: 1420, approved: 1250, rejected: 170 },
    { month: "May", applications: 1380, approved: 1200, rejected: 180 },
    { month: "Jun", applications: 1520, approved: 1350, rejected: 170 }
  ];

  const schemeDistribution = [
    { name: "PM Awas", value: 35, beneficiaries: 12500, color: "#1B7431" },
    { name: "PM Kisan", value: 28, beneficiaries: 9800, color: "#F7B500" },
    { name: "Ayushman Bharat", value: 22, beneficiaries: 7600, color: "#7CC76C" },
    { name: "MGNREGA", value: 10, beneficiaries: 3400, color: "#6B7280" },
    { name: "Others", value: 5, beneficiaries: 1700, color: "#E5E7EB" }
  ];

  const districtPerformance = [
    { district: "Patna", applications: 2450, approved: 2100, efficiency: 85.7 },
    { district: "Gaya", applications: 1890, approved: 1620, efficiency: 85.7 },
    { district: "Bhagalpur", applications: 1650, approved: 1410, efficiency: 85.4 },
    { district: "Muzaffarpur", applications: 1980, approved: 1690, efficiency: 85.4 },
    { district: "Darbhanga", applications: 1520, approved: 1300, efficiency: 85.5 }
  ];

  const beneficiaryDemographics = [
    { age: "18-25", count: 3200, percentage: 25 },
    { age: "26-35", count: 4800, percentage: 38 },
    { age: "36-50", count: 3600, percentage: 28 },
    { age: "51+", count: 1400, percentage: 11 }
  ];

  const exportReport = (type: string) => {
    if (type === 'csv') {
      // Export beneficiaries data as CSV
      const csvData = [
        ['ID', 'Name', 'District', 'Status', 'Application Date', 'Scheme'],
        ...beneficiaries.map(b => [
          b.id,
          b.name,
          b.district,
          b.status,
          b.applicationDate,
          b.scheme
        ])
      ];

      const csvContent = csvData.map(row => row.join(',')).join('\n');
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      link.setAttribute('download', `beneficiaries_report_${new Date().toISOString().split('T')[0]}.csv`);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

    } else if (type === 'excel') {
      // For Excel, we'll create a more comprehensive report
      const excelData = [
        ['Beneficiaries Report'],
        [''],
        ['Summary Statistics'],
        ['Total Beneficiaries', stats.totalBeneficiaries],
        ['Verified', stats.verifiedBeneficiaries],
        ['Pending', stats.pendingBeneficiaries],
        ['Rejected', stats.rejectedBeneficiaries],
        [''],
        ['Beneficiaries Details'],
        ['ID', 'Name', 'District', 'Status', 'Application Date', 'Scheme'],
        ...beneficiaries.map(b => [
          b.id,
          b.name,
          b.district,
          b.status,
          b.applicationDate,
          b.scheme
        ]),
        [''],
        ['Officers Summary'],
        ['Total Officers', stats.totalOfficers],
        ['Active Officers', stats.activeOfficers],
        [''],
        ['Schemes Summary'],
        ['Total Schemes', stats.totalSchemes],
        [''],
        ['Gram Sabhas Summary'],
        ['Total Gram Sabhas', stats.totalGramSabhas]
      ];

      const csvContent = excelData.map(row =>
        Array.isArray(row) ? row.join(',') : row
      ).join('\n');

      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      link.setAttribute('download', `comprehensive_report_${new Date().toISOString().split('T')[0]}.csv`);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

    } else if (type === 'pdf') {
      // Mock PDF export - in a real app, would use jsPDF or similar
      alert('PDF export functionality would generate a formatted report with charts and statistics');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-8"
    >
      <div className="text-center lg:text-left">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
          Reports & Analytics
        </h1>
        <p className="text-lg text-muted-foreground">
          Comprehensive insights into scheme performance, beneficiary trends, and system efficiency
        </p>
      </div>

      {/* Controls */}
      <GlassCard className="p-6">
        <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
          <div className="flex flex-col sm:flex-row gap-4">
            <Select value={timeRange} onValueChange={setTimeRange}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Time Range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1month">Last Month</SelectItem>
                <SelectItem value="3months">Last 3 Months</SelectItem>
                <SelectItem value="6months">Last 6 Months</SelectItem>
                <SelectItem value="1year">Last Year</SelectItem>
              </SelectContent>
            </Select>
            <Select value={reportType} onValueChange={setReportType}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Report Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="overview">Overview</SelectItem>
                <SelectItem value="schemes">Scheme Performance</SelectItem>
                <SelectItem value="districts">District Analysis</SelectItem>
                <SelectItem value="beneficiaries">Beneficiary Insights</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => exportReport("pdf")}>
              <Download className="h-4 w-4 mr-2" />
              Export PDF
            </Button>
            <Button variant="outline" onClick={() => exportReport("excel")}>
              <Download className="h-4 w-4 mr-2" />
              Export Excel
            </Button>
          </div>
        </div>
      </GlassCard>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <GlassCard className="text-center p-6">
          <FileText className="mx-auto mb-3 h-10 w-10 text-primary" />
          <h3 className="mb-1 font-heading text-3xl font-bold text-foreground">
            {totalApplications.toLocaleString()}
          </h3>
          <p className="text-sm text-muted-foreground font-medium">Total Applications</p>
          <span className="text-xs text-success">+12% from last month</span>
        </GlassCard>
        <GlassCard className="text-center p-6">
          <BarChart3 className="mx-auto mb-3 h-10 w-10 text-success" />
          <h3 className="mb-1 font-heading text-3xl font-bold text-foreground">
            {approvalRate}%
          </h3>
          <p className="text-sm text-muted-foreground font-medium">Approval Rate</p>
          <span className="text-xs text-success">+2% from last month</span>
        </GlassCard>
        <GlassCard className="text-center p-6">
          <TrendingUp className="mx-auto mb-3 h-10 w-10 text-accent" />
          <h3 className="mb-1 font-heading text-3xl font-bold text-foreground">
            {avgProcessingTime}
          </h3>
          <p className="text-sm text-muted-foreground font-medium">Avg Processing Time</p>
          <span className="text-xs text-destructive">+1 day from last month</span>
        </GlassCard>
        <GlassCard className="text-center p-6">
          <PieChart className="mx-auto mb-3 h-10 w-10 text-primary" />
          <h3 className="mb-1 font-heading text-3xl font-bold text-foreground">
            {activeSchemes}
          </h3>
          <p className="text-sm text-muted-foreground font-medium">Active Schemes</p>
          <span className="text-xs text-muted-foreground">No change</span>
        </GlassCard>
      </div>

      {/* Charts Tabs */}
      <Tabs defaultValue="applications" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="applications">Applications</TabsTrigger>
          <TabsTrigger value="schemes">Schemes</TabsTrigger>
          <TabsTrigger value="districts">Districts</TabsTrigger>
          <TabsTrigger value="demographics">Demographics</TabsTrigger>
        </TabsList>

        <TabsContent value="applications" className="space-y-6">
          <GlassCard className="p-8">
            <div className="flex items-center gap-3 mb-6">
              <TrendingUp className="h-6 w-6 text-primary" />
              <h2 className="text-2xl font-bold text-foreground">Monthly Applications Trend</h2>
            </div>
            <ResponsiveContainer width="100%" height={400}>
              <AreaChart data={monthlyApplications}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis
                  dataKey="month"
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                />
                <YAxis
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                    color: 'hsl(var(--card-foreground))'
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="applications"
                  stackId="1"
                  stroke="hsl(var(--primary))"
                  fill="hsl(var(--primary))"
                  fillOpacity={0.6}
                  name="Total Applications"
                />
                <Area
                  type="monotone"
                  dataKey="approved"
                  stackId="2"
                  stroke="hsl(var(--success))"
                  fill="hsl(var(--success))"
                  fillOpacity={0.6}
                  name="Approved"
                />
                <Area
                  type="monotone"
                  dataKey="rejected"
                  stackId="3"
                  stroke="hsl(var(--destructive))"
                  fill="hsl(var(--destructive))"
                  fillOpacity={0.6}
                  name="Rejected"
                />
              </AreaChart>
            </ResponsiveContainer>
          </GlassCard>
        </TabsContent>

        <TabsContent value="schemes" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <GlassCard className="p-8">
              <div className="flex items-center gap-3 mb-6">
                <PieChart className="h-6 w-6 text-accent" />
                <h2 className="text-2xl font-bold text-foreground">Scheme Distribution</h2>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <RechartsPieChart>
                  <Pie
                    data={schemeDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {schemeDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </RechartsPieChart>
              </ResponsiveContainer>
              <div className="flex flex-wrap justify-center gap-4 mt-4">
                {schemeDistribution.map((item, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-sm text-muted-foreground">{item.name}</span>
                  </div>
                ))}
              </div>
            </GlassCard>

            <GlassCard className="p-8">
              <div className="flex items-center gap-3 mb-6">
                <BarChart3 className="h-6 w-6 text-primary" />
                <h2 className="text-2xl font-bold text-foreground">Scheme Beneficiaries</h2>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={schemeDistribution}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis
                    dataKey="name"
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={12}
                    angle={-45}
                    textAnchor="end"
                    height={80}
                  />
                  <YAxis
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={12}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                      color: 'hsl(var(--card-foreground))'
                    }}
                  />
                  <Bar
                    dataKey="beneficiaries"
                    fill="hsl(var(--primary))"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </GlassCard>
          </div>
        </TabsContent>

        <TabsContent value="districts" className="space-y-6">
          <GlassCard className="p-8">
            <div className="flex items-center gap-3 mb-6">
              <BarChart3 className="h-6 w-6 text-primary" />
              <h2 className="text-2xl font-bold text-foreground">District Performance</h2>
            </div>
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={districtPerformance}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis
                  dataKey="district"
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                />
                <YAxis
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                    color: 'hsl(var(--card-foreground))'
                  }}
                />
                <Bar
                  dataKey="applications"
                  fill="hsl(var(--primary))"
                  name="Total Applications"
                  radius={[4, 4, 0, 0]}
                />
                <Bar
                  dataKey="approved"
                  fill="hsl(var(--success))"
                  name="Approved Applications"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </GlassCard>
        </TabsContent>

        <TabsContent value="demographics" className="space-y-6">
          <GlassCard className="p-8">
            <div className="flex items-center gap-3 mb-6">
              <BarChart3 className="h-6 w-6 text-accent" />
              <h2 className="text-2xl font-bold text-foreground">Beneficiary Age Demographics</h2>
            </div>
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={beneficiaryDemographics} layout="horizontal">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis
                  type="number"
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                />
                <YAxis
                  dataKey="age"
                  type="category"
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  width={80}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                    color: 'hsl(var(--card-foreground))'
                  }}
                />
                <Bar
                  dataKey="count"
                  fill="hsl(var(--accent))"
                  radius={[0, 4, 4, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </GlassCard>
        </TabsContent>
      </Tabs>
    </motion.div>
  );
};

export default Reports;