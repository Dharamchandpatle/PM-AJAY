import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import useOfficerAuth from "@/hooks/useOfficerAuth";
import { CartesianGrid, Cell, Legend, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const COLORS = ["#1B7431", "#F7B500", "#2563EB", "#9333EA", "#F97316", "#EF4444"];

const ReportsPage = () => {
  const { schemeBreakdown, verificationOutcome, monthly } = useOfficerAuth();

  const handleDownload = (type: "csv" | "pdf") => {
    const rows = [
      ["Month", "Verified", "Approvals", "Pending"],
      ...monthly.map(item => [item.month, item.verified, item.approvals, item.pending])
    ];
    const content = rows.map(row => row.join(",")).join("\n");
    const blob = new Blob([content], { type: type === "csv" ? "text/csv" : "application/pdf" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `verification-report.${type}`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Reports</h1>
          <p className="text-sm text-muted-foreground">Generate analytics for district and state submissions</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => handleDownload("csv")}>Download CSV</Button>
          <Button onClick={() => handleDownload("pdf")}>Download PDF</Button>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader className="space-y-1">
            <CardTitle className="text-lg">Scheme wise coverage</CardTitle>
            <p className="text-sm text-muted-foreground">Distribution across flagship schemes</p>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={schemeBreakdown}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={110}
                  label
                >
                  {schemeBreakdown.map((entry, index) => (
                    <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="space-y-1">
            <CardTitle className="text-lg">Verification outcome trend</CardTitle>
            <p className="text-sm text-muted-foreground">Monthly status comparison</p>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthly}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="verified" stroke="#1B7431" strokeWidth={3} dot={false} />
                <Line type="monotone" dataKey="approvals" stroke="#2563EB" strokeWidth={3} dot={false} />
                <Line type="monotone" dataKey="pending" stroke="#F97316" strokeWidth={3} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="space-y-1">
          <CardTitle className="text-lg">Quarterly status summary</CardTitle>
          <p className="text-sm text-muted-foreground">Verification, pending and rejection counts</p>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-4">
          {verificationOutcome.map(item => (
            <div key={item.name} className="rounded-lg border border-border/60 bg-white p-4 shadow-sm">
              <p className="text-xs uppercase tracking-wide text-muted-foreground">{item.name}</p>
              <p className="mt-2 text-2xl font-semibold text-foreground">{item.value}</p>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
};

export default ReportsPage;
