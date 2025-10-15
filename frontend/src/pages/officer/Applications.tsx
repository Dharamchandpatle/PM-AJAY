import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import useOfficerAuth from "@/hooks/useOfficerAuth";
import { useMemo, useState } from "react";

const ApplicationsPage = () => {
  const { applications, updateApplicationStatus, loading } = useOfficerAuth();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");

  const filteredApplications = useMemo(() => {
    return applications.filter(app => {
      const matchesSearch = `${app.beneficiaryName} ${app.scheme} ${app.id}`.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = statusFilter === "All" || app.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [applications, search, statusFilter]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Applications</h1>
          <p className="text-sm text-muted-foreground">Review and forward beneficiary applications for approval</p>
        </div>
      </div>

      <Card>
        <CardHeader className="space-y-2">
          <CardTitle className="text-lg">Assigned applications</CardTitle>
          <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <Input
              placeholder="Search applications"
              className="w-full md:w-72"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Button variant={statusFilter === "All" ? "default" : "outline"} size="sm" onClick={() => setStatusFilter("All")}>All</Button>
              {(["Submitted", "Under Review", "Verified", "Forwarded"] as const).map(status => (
                <Button
                  key={status}
                  variant={statusFilter === status ? "default" : "outline"}
                  size="sm"
                  onClick={() => setStatusFilter(status)}
                >
                  {status}
                </Button>
              ))}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Application ID</TableHead>
                  <TableHead>Beneficiary</TableHead>
                  <TableHead>Scheme</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Submitted</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredApplications.map(app => (
                  <TableRow key={app.id}>
                    <TableCell>{app.id}</TableCell>
                    <TableCell>
                      <div className="font-medium text-foreground">{app.beneficiaryName}</div>
                      <div className="text-xs text-muted-foreground">{app.remarks}</div>
                    </TableCell>
                    <TableCell>{app.scheme}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{app.status}</Badge>
                    </TableCell>
                    <TableCell>{new Date(app.submittedOn).toLocaleString()}</TableCell>
                    <TableCell className="text-right space-x-2 whitespace-nowrap">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => updateApplicationStatus(app.id, "Verified", app)}
                      >
                        Verify
                      </Button>
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => updateApplicationStatus(app.id, "Forwarded", app)}
                      >
                        Forward
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          {filteredApplications.length === 0 && (
            <div className="mt-6 rounded-lg border border-dashed border-border/60 p-6 text-center text-sm text-muted-foreground">
              No applications found with the current filters.
            </div>
          )}
          {loading && <p className="mt-4 text-xs text-muted-foreground">Updating application status…</p>}
        </CardContent>
      </Card>
    </div>
  );
};

export default ApplicationsPage;
