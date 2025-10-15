import { GlassCard } from "@/components/GlassCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useAdminAuth } from "@/hooks/useAdminAuth";
import { motion } from "framer-motion";
import { Calendar, Edit, Eye, Mail, MapPin, Phone, Search, UserCheck, UserPlus, UserX } from "lucide-react";
import { useMemo, useState } from "react";

const Officers = () => {
  const { officers, updateOfficerStatus } = useAdminAuth();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [districtFilter, setDistrictFilter] = useState("all");
  const [selectedOfficer, setSelectedOfficer] = useState(null);

  const filteredOfficers = useMemo(() => {
    return officers.filter(officer => {
      const matchesSearch = officer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           officer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           officer.district.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === "all" || officer.status === statusFilter;
      const matchesDistrict = districtFilter === "all" || officer.district === districtFilter;
      return matchesSearch && matchesStatus && matchesDistrict;
    });
  }, [officers, searchTerm, statusFilter, districtFilter]);

  const getStatusBadge = (status) => {
    const statusConfig = {
      Active: { variant: "default", icon: UserCheck, color: "text-success" },
      Inactive: { variant: "secondary", icon: UserX, color: "text-muted-foreground" },
      Suspended: { variant: "destructive", icon: UserX, color: "text-destructive" }
    };
    const config = statusConfig[status];
    return (
      <Badge variant={config.variant} className="flex items-center gap-1">
        <config.icon className={`h-3 w-3 ${config.color}`} />
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    );
  };

  const handleStatusUpdate = (officerId, newStatus) => {
    updateOfficerStatus(officerId, newStatus);
  };

  const stats = {
    total: officers.length,
    active: officers.filter(o => o.status === "active").length,
    inactive: officers.filter(o => o.status === "inactive").length,
    suspended: officers.filter(o => o.status === "suspended").length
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
          Officer Management
        </h1>
        <p className="text-lg text-muted-foreground">
          Monitor and manage field officers across all districts and states
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <GlassCard className="text-center">
          <UserCheck className="mx-auto mb-3 h-10 w-10 text-primary" />
          <h3 className="mb-1 font-heading text-3xl font-bold text-foreground">
            {stats.total}
          </h3>
          <p className="text-sm text-muted-foreground font-medium">Total Officers</p>
        </GlassCard>
        <GlassCard className="text-center">
          <UserCheck className="mx-auto mb-3 h-10 w-10 text-success" />
          <h3 className="mb-1 font-heading text-3xl font-bold text-foreground">
            {stats.active}
          </h3>
          <p className="text-sm text-muted-foreground font-medium">Active</p>
        </GlassCard>
        <GlassCard className="text-center">
          <UserX className="mx-auto mb-3 h-10 w-10 text-muted-foreground" />
          <h3 className="mb-1 font-heading text-3xl font-bold text-foreground">
            {stats.inactive}
          </h3>
          <p className="text-sm text-muted-foreground font-medium">Inactive</p>
        </GlassCard>
        <GlassCard className="text-center">
          <UserX className="mx-auto mb-3 h-10 w-10 text-destructive" />
          <h3 className="mb-1 font-heading text-3xl font-bold text-foreground">
            {stats.suspended}
          </h3>
          <p className="text-sm text-muted-foreground font-medium">Suspended</p>
        </GlassCard>
      </div>

      {/* Filters and Search */}
      <GlassCard className="p-6">
        <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
          <div className="flex flex-col sm:flex-row gap-4 flex-1">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by name, email, or district..."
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
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
                <SelectItem value="suspended">Suspended</SelectItem>
              </SelectContent>
            </Select>
            <Select value={districtFilter} onValueChange={setDistrictFilter}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Filter by district" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Districts</SelectItem>
                <SelectItem value="Patna">Patna</SelectItem>
                <SelectItem value="Gaya">Gaya</SelectItem>
                <SelectItem value="Bhagalpur">Bhagalpur</SelectItem>
                <SelectItem value="Muzaffarpur">Muzaffarpur</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button className="flex items-center gap-2">
            <UserPlus className="h-4 w-4" />
            Add Officer
          </Button>
        </div>
      </GlassCard>

      {/* Officers Table */}
      <GlassCard className="p-6">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>District</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Joined Date</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredOfficers.map((officer) => (
                <TableRow key={officer.id}>
                  <TableCell className="font-medium">{officer.name}</TableCell>
                  <TableCell>{officer.email}</TableCell>
                  <TableCell>{officer.phone}</TableCell>
                  <TableCell>{officer.district}</TableCell>
                  <TableCell>{getStatusBadge(officer.status)}</TableCell>
                  <TableCell>{officer.joinedDate}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setSelectedOfficer(officer)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl">
                          <DialogHeader>
                            <DialogTitle>Officer Details</DialogTitle>
                          </DialogHeader>
                          {selectedOfficer && (
                            <div className="space-y-6">
                              <div className="grid grid-cols-2 gap-4">
                                <Card>
                                  <CardHeader className="pb-3">
                                    <CardTitle className="text-lg flex items-center gap-2">
                                      <UserCheck className="h-5 w-5" />
                                      Basic Information
                                    </CardTitle>
                                  </CardHeader>
                                  <CardContent className="space-y-3">
                                    <div>
                                      <label className="text-sm font-medium">Name</label>
                                      <p className="text-sm text-muted-foreground">{selectedOfficer.name}</p>
                                    </div>
                                    <div>
                                      <label className="text-sm font-medium">Email</label>
                                      <p className="text-sm text-muted-foreground flex items-center gap-2">
                                        <Mail className="h-3 w-3" />
                                        {selectedOfficer.email}
                                      </p>
                                    </div>
                                    <div>
                                      <label className="text-sm font-medium">Phone</label>
                                      <p className="text-sm text-muted-foreground flex items-center gap-2">
                                        <Phone className="h-3 w-3" />
                                        {selectedOfficer.phone}
                                      </p>
                                    </div>
                                    <div>
                                      <label className="text-sm font-medium">Status</label>
                                      <div className="mt-1">{getStatusBadge(selectedOfficer.status)}</div>
                                    </div>
                                  </CardContent>
                                </Card>

                                <Card>
                                  <CardHeader className="pb-3">
                                    <CardTitle className="text-lg flex items-center gap-2">
                                      <MapPin className="h-5 w-5" />
                                      Location & Assignment
                                    </CardTitle>
                                  </CardHeader>
                                  <CardContent className="space-y-3">
                                    <div>
                                      <label className="text-sm font-medium">District</label>
                                      <p className="text-sm text-muted-foreground">{selectedOfficer.district}</p>
                                    </div>
                                    <div>
                                      <label className="text-sm font-medium">State</label>
                                      <p className="text-sm text-muted-foreground">{selectedOfficer.state}</p>
                                    </div>
                                    <div>
                                      <label className="text-sm font-medium">Assigned Villages</label>
                                      <p className="text-sm text-muted-foreground">{selectedOfficer.assignedVillages}</p>
                                    </div>
                                    <div>
                                      <label className="text-sm font-medium">Joined Date</label>
                                      <p className="text-sm text-muted-foreground flex items-center gap-2">
                                        <Calendar className="h-3 w-3" />
                                        {selectedOfficer.joinedDate}
                                      </p>
                                    </div>
                                  </CardContent>
                                </Card>
                              </div>

                              <Card>
                                <CardHeader className="pb-3">
                                  <CardTitle className="text-lg">Performance Metrics</CardTitle>
                                </CardHeader>
                                <CardContent>
                                  <div className="grid grid-cols-3 gap-4">
                                    <div className="text-center">
                                      <div className="text-2xl font-bold text-primary">{selectedOfficer.metrics.verifiedBeneficiaries}</div>
                                      <div className="text-sm text-muted-foreground">Verified Beneficiaries</div>
                                    </div>
                                    <div className="text-center">
                                      <div className="text-2xl font-bold text-success">{selectedOfficer.metrics.applicationsProcessed}</div>
                                      <div className="text-sm text-muted-foreground">Applications Processed</div>
                                    </div>
                                    <div className="text-center">
                                      <div className="text-2xl font-bold text-accent">{selectedOfficer.metrics.avgProcessingTime}</div>
                                      <div className="text-sm text-muted-foreground">Avg Processing Time</div>
                                    </div>
                                  </div>
                                </CardContent>
                              </Card>
                            </div>
                          )}
                        </DialogContent>
                      </Dialog>
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                      {officer.status === "active" ? (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleStatusUpdate(officer.id, "suspended")}
                          className="text-destructive hover:text-destructive"
                        >
                          <UserX className="h-4 w-4" />
                        </Button>
                      ) : (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleStatusUpdate(officer.id, "active")}
                          className="text-success hover:text-success"
                        >
                          <UserCheck className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        {filteredOfficers.length === 0 && (
          <div className="text-center py-8">
            <UserCheck className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
            <p className="text-muted-foreground">No officers found matching your criteria.</p>
          </div>
        )}
      </GlassCard>
    </motion.div>
  );
};

export default Officers;