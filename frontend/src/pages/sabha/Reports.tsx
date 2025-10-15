import SabhaNavbar from "@/components/SabhaNavbar";
import SabhaSidebar from "@/components/SabhaSidebar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useSabhaAuth } from "@/hooks/useSabhaAuth";
import { motion } from "framer-motion";
import { Download } from "lucide-react";
import { Bar, BarChart, CartesianGrid, Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const Reports = () => {
  const { applications, stats } = useSabhaAuth();

  // Data for pie chart - approval status distribution
  const statusData = [
    { name: "Approved by Sabha", value: stats.approvedBySabha, color: "#10b981" },
    { name: "Forwarded to District", value: stats.forwardedToDistrict, color: "#3b82f6" },
    { name: "Rejected", value: applications.filter(a => a.status === "Rejected").length, color: "#ef4444" },
    { name: "Pending", value: stats.pendingVerifications, color: "#f59e0b" }
  ];

  // Data for bar chart - monthly approvals vs rejections
  const monthlyData = [
    { month: "Jul", approvals: 38, rejections: 7 },
    { month: "Aug", approvals: 44, rejections: 8 },
    { month: "Sep", approvals: 41, rejections: 7 },
    { month: "Oct", approvals: 47, rejections: 8 }
  ];

  const handleExportCSV = () => {
    // Mock CSV export
    const csvContent = "data:text/csv;charset=utf-8," +
      "Beneficiary Name,Scheme,Status,District,Village\n" +
      applications.map(app =>
        `${app.beneficiaryName},${app.scheme},${app.status},${app.district},${app.village}`
      ).join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "sabha_report.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleExportPDF = () => {
    // Mock PDF export - in real app, would use a library like jsPDF
    alert("PDF export functionality would be implemented here");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <SabhaNavbar />
      <SabhaSidebar />

      <main className="ml-64 pt-16 p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-8"
        >
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">Reports</h1>
              <p className="text-gray-600">Analytics and insights on beneficiary applications</p>
            </div>
            <div className="flex space-x-2">
              <Button variant="outline" onClick={handleExportCSV}>
                <Download className="h-4 w-4 mr-2" />
                Export CSV
              </Button>
              <Button variant="outline" onClick={handleExportPDF}>
                <Download className="h-4 w-4 mr-2" />
                Export PDF
              </Button>
            </div>
          </div>

          {/* Charts Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Pie Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Application Status Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={statusData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {statusData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Bar Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Monthly Approvals vs Rejections</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="approvals" fill="#10b981" name="Approvals" />
                    <Bar dataKey="rejections" fill="#ef4444" name="Rejections" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Summary Statistics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">Total Applications</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-gray-800">{stats.totalApplications}</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">Approval Rate</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">
                  {stats.totalApplications > 0
                    ? Math.round((stats.approvedBySabha / stats.totalApplications) * 100)
                    : 0}%
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">Forwarded Rate</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">
                  {stats.totalApplications > 0
                    ? Math.round((stats.forwardedToDistrict / stats.totalApplications) * 100)
                    : 0}%
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">Rejection Rate</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">
                  {stats.totalApplications > 0
                    ? Math.round((applications.filter(a => a.status === "Rejected").length / stats.totalApplications) * 100)
                    : 0}%
                </div>
              </CardContent>
            </Card>
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default Reports;