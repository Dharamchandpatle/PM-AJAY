import { GlassCard } from "@/components/GlassCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useAdminAuth } from "@/hooks/useAdminAuth";
import { motion } from "framer-motion";
import { CheckCircle, Clock, Download, Eye, FileText, Search, UserCheck, XCircle } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

const Beneficiaries = () => {
  const { beneficiaries, updateBeneficiaryStatus } = useAdminAuth();
  const [searchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [schemeFilter, setSchemeFilter] = useState("all");
  const [selectedBeneficiary, setSelectedBeneficiary] = useState(null);
  const [selectedBeneficiaries, setSelectedBeneficiaries] = useState([]);

  // Handle search from URL params (from navbar)
  useEffect(() => {
    const searchQuery = searchParams.get('search');
    if (searchQuery) {
      setSearchTerm(searchQuery);
    }
  }, [searchParams]);

  const handleSelectBeneficiary = (beneficiaryId) => {
    setSelectedBeneficiaries(prev =>
      prev.includes(beneficiaryId)
        ? prev.filter(id => id !== beneficiaryId)
        : [...prev, beneficiaryId]
    );
  };

  const handleSelectAll = () => {
    setSelectedBeneficiaries(
      selectedBeneficiaries.length === filteredBeneficiaries.length
        ? []
        : filteredBeneficiaries.map(b => b.id)
    );
  };

  const handleBulkStatusUpdate = (newStatus) => {
    selectedBeneficiaries.forEach(id => {
      updateBeneficiaryStatus(id, newStatus);
    });
    setSelectedBeneficiaries([]);
  };

  const filteredBeneficiaries = useMemo(() => {
    return beneficiaries.filter(beneficiary => {
      const matchesSearch = beneficiary.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           beneficiary.aadhaar.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           beneficiary.village.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === "all" || beneficiary.status === statusFilter;
      const matchesScheme = schemeFilter === "all" || beneficiary.scheme === schemeFilter;
      return matchesSearch && matchesStatus && matchesScheme;
    });
  }, [beneficiaries, searchTerm, statusFilter, schemeFilter]);

  const getStatusBadge = (status) => {
    const statusConfig = {
      Verified: { variant: "default", icon: CheckCircle, color: "text-success" },
      Pending: { variant: "secondary", icon: Clock, color: "text-accent" },
      Rejected: { variant: "destructive", icon: XCircle, color: "text-destructive" }
    };
    const config = statusConfig[status];
    return (
      <Badge variant={config.variant} className="flex items-center gap-1">
        <config.icon className={`h-3 w-3 ${config.color}`} />
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    );
  };

  const handleStatusUpdate = (beneficiaryId, newStatus) => {
    updateBeneficiaryStatus(beneficiaryId, newStatus);
  };

  const exportData = () => {
    const csvContent = [
      ["Name", "Aadhaar", "Scheme", "Status", "Village", "District", "State", "Applied Date"],
      ...filteredBeneficiaries.map(b => [
        b.name,
        b.aadhaar,
        b.scheme,
        b.status,
        b.village,
        b.district,
        b.state,
        b.appliedDate
      ])
    ].map(row => row.join(",")).join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "beneficiaries.csv";
    a.click();
    window.URL.revokeObjectURL(url);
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
          Beneficiary Management
        </h1>
        <p className="text-lg text-muted-foreground">
          Review, verify, and manage beneficiary applications across all schemes
        </p>
      </div>

      {/* Filters and Search */}
      <GlassCard className="p-6">
        <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
          <div className="flex flex-col sm:flex-row gap-4 flex-1">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by name, Aadhaar, or village..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="verified">Verified</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>
            <Select value={schemeFilter} onValueChange={setSchemeFilter}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Filter by scheme" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Schemes</SelectItem>
                <SelectItem value="PM Awas">PM Awas</SelectItem>
                <SelectItem value="PM Kisan">PM Kisan</SelectItem>
                <SelectItem value="Ayushman Bharat">Ayushman Bharat</SelectItem>
                <SelectItem value="MGNREGA">MGNREGA</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button onClick={exportData} variant="outline" className="flex items-center gap-2">
            <Download className="h-4 w-4" />
            Export CSV
          </Button>
        </div>
      </GlassCard>

      {/* Bulk Actions Bar */}
      {selectedBeneficiaries.length > 0 && (
        <GlassCard className="p-4 bg-blue-50 border-blue-200">
          <div className="flex items-center justify-between">
            <span className="text-sm text-blue-700 font-medium">
              {selectedBeneficiaries.length} beneficiary(ies) selected
            </span>
            <div className="flex gap-2">
              <Button
                onClick={() => handleBulkStatusUpdate('verified')}
                className="bg-green-600 hover:bg-green-700"
                size="sm"
              >
                <CheckCircle className="w-4 h-4 mr-2" />
                Approve Selected
              </Button>
              <Button
                onClick={() => handleBulkStatusUpdate('rejected')}
                className="bg-red-600 hover:bg-red-700"
                size="sm"
              >
                <XCircle className="w-4 h-4 mr-2" />
                Reject Selected
              </Button>
              <Button
                onClick={() => setSelectedBeneficiaries([])}
                variant="outline"
                size="sm"
              >
                Clear Selection
              </Button>
            </div>
          </div>
        </GlassCard>
      )}

      {/* Beneficiaries Table */}
      <GlassCard className="p-6">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12">
                  <Checkbox
                    checked={selectedBeneficiaries.length === filteredBeneficiaries.length && filteredBeneficiaries.length > 0}
                    onCheckedChange={handleSelectAll}
                  />
                </TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Aadhaar</TableHead>
                <TableHead>Scheme</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Applied Date</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredBeneficiaries.map((beneficiary) => (
                <TableRow key={beneficiary.id}>
                  <TableCell>
                    <Checkbox
                      checked={selectedBeneficiaries.includes(beneficiary.id)}
                      onCheckedChange={() => handleSelectBeneficiary(beneficiary.id)}
                    />
                  </TableCell>
                  <TableCell className="font-medium">{beneficiary.name}</TableCell>
                  <TableCell>{beneficiary.aadhaar}</TableCell>
                  <TableCell>{beneficiary.scheme}</TableCell>
                  <TableCell>{getStatusBadge(beneficiary.status)}</TableCell>
                  <TableCell>{`${beneficiary.village}, ${beneficiary.district}`}</TableCell>
                  <TableCell>{beneficiary.appliedDate}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setSelectedBeneficiary(beneficiary)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl">
                          <DialogHeader>
                            <DialogTitle>Beneficiary Details</DialogTitle>
                          </DialogHeader>
                          {selectedBeneficiary && (
                            <div className="space-y-4">
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <label className="text-sm font-medium">Name</label>
                                  <p className="text-sm text-muted-foreground">{selectedBeneficiary.name}</p>
                                </div>
                                <div>
                                  <label className="text-sm font-medium">Aadhaar</label>
                                  <p className="text-sm text-muted-foreground">{selectedBeneficiary.aadhaar}</p>
                                </div>
                                <div>
                                  <label className="text-sm font-medium">Scheme</label>
                                  <p className="text-sm text-muted-foreground">{selectedBeneficiary.scheme}</p>
                                </div>
                                <div>
                                  <label className="text-sm font-medium">Status</label>
                                  <div className="mt-1">{getStatusBadge(selectedBeneficiary.status)}</div>
                                </div>
                                <div>
                                  <label className="text-sm font-medium">Village</label>
                                  <p className="text-sm text-muted-foreground">{selectedBeneficiary.village}</p>
                                </div>
                                <div>
                                  <label className="text-sm font-medium">District</label>
                                  <p className="text-sm text-muted-foreground">{selectedBeneficiary.district}</p>
                                </div>
                                <div>
                                  <label className="text-sm font-medium">State</label>
                                  <p className="text-sm text-muted-foreground">{selectedBeneficiary.state}</p>
                                </div>
                                <div>
                                  <label className="text-sm font-medium">Applied Date</label>
                                  <p className="text-sm text-muted-foreground">{selectedBeneficiary.appliedDate}</p>
                                </div>
                              </div>
                              <div>
                                <label className="text-sm font-medium">Documents</label>
                                <div className="mt-2 space-y-2">
                                  {selectedBeneficiary.documents?.map((doc, index) => (
                                    <div key={index} className="flex items-center gap-2 p-2 border rounded">
                                      <FileText className="h-4 w-4" />
                                      <span className="text-sm">{doc.name}</span>
                                      <Badge variant="outline">{doc.status}</Badge>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>
                          )}
                        </DialogContent>
                      </Dialog>
                      {beneficiary.status === "pending" && (
                        <>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleStatusUpdate(beneficiary.id, "verified")}
                            className="text-success hover:text-success"
                          >
                            <CheckCircle className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleStatusUpdate(beneficiary.id, "rejected")}
                            className="text-destructive hover:text-destructive"
                          >
                            <XCircle className="h-4 w-4" />
                          </Button>
                        </>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        {filteredBeneficiaries.length === 0 && (
          <div className="text-center py-8">
            <UserCheck className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
            <p className="text-muted-foreground">No beneficiaries found matching your criteria.</p>
          </div>
        )}
      </GlassCard>
    </motion.div>
  );
};

export default Beneficiaries;