import { GlassCard } from "@/components/GlassCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAdminAuth } from "@/hooks/useAdminAuth";
import { motion } from "framer-motion";
import { AlertTriangle, Calendar, CheckCircle, Clock, MapPin, Search, TrendingUp, Users } from "lucide-react";
import { useMemo, useState } from "react";

const GramSabha = () => {
  const { gramSabhas } = useAdminAuth();
  const [searchTerm, setSearchTerm] = useState("");
  const [districtFilter, setDistrictFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredGramSabhas = useMemo(() => {
    return gramSabhas.filter(sabha => {
      const matchesSearch = sabha.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           sabha.district.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           sabha.block.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesDistrict = districtFilter === "all" || sabha.district === districtFilter;
      const matchesStatus = statusFilter === "all" || sabha.status === statusFilter;
      return matchesSearch && matchesDistrict && matchesStatus;
    });
  }, [gramSabhas, searchTerm, districtFilter, statusFilter]);

  const getStatusBadge = (status) => {
    const statusConfig = {
      Active: { variant: "default", icon: CheckCircle, color: "text-success" },
      Pending: { variant: "secondary", icon: Clock, color: "text-accent" },
      Inactive: { variant: "destructive", icon: AlertTriangle, color: "text-destructive" }
    };
    const config = statusConfig[status];
    return (
      <Badge variant={config.variant} className="flex items-center gap-1">
        <config.icon className={`h-3 w-3 ${config.color}`} />
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    );
  };

  const getProgressColor = (percentage) => {
    if (percentage >= 80) return "bg-success";
    if (percentage >= 60) return "bg-accent";
    return "bg-destructive";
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
          Gram Sabha Overview
        </h1>
        <p className="text-lg text-muted-foreground">
          Monitor Gram Sabha activities, beneficiary verification progress, and scheme implementation
        </p>
      </div>

      {/* Filters */}
      <GlassCard className="p-6">
        <div className="flex flex-col lg:flex-row gap-4 items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by Gram Sabha name, district, or block..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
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
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="inactive">Inactive</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </GlassCard>

      {/* Gram Sabha Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredGramSabhas.map((sabha, index) => (
          <motion.div
            key={sabha.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <GlassCard className="p-6 hover:scale-105 transition-transform duration-200">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-1">{sabha.name}</h3>
                  <p className="text-sm text-muted-foreground flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {sabha.district}, {sabha.state}
                  </p>
                </div>
                {getStatusBadge(sabha.status)}
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <Users className="h-4 w-4 text-primary" />
                      <span className="text-2xl font-bold text-primary">{sabha.totalBeneficiaries}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">Total Beneficiaries</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <CheckCircle className="h-4 w-4 text-success" />
                      <span className="text-2xl font-bold text-success">{sabha.verifiedBeneficiaries}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">Verified</p>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">Verification Progress</span>
                    <span className="text-sm text-muted-foreground">
                      {Math.round((sabha.verifiedBeneficiaries / sabha.totalBeneficiaries) * 100)}%
                    </span>
                  </div>
                  <Progress
                    value={(sabha.verifiedBeneficiaries / sabha.totalBeneficiaries) * 100}
                    className="h-2"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Block</p>
                    <p className="font-medium">{sabha.block}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Last Meeting</p>
                    <p className="font-medium flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {sabha.lastMeeting}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <h4 className="font-medium mb-3 flex items-center gap-2">
                    <TrendingUp className="h-4 w-4" />
                    Recent Activity
                  </h4>
                  <div className="space-y-2">
                    {sabha.recentActivities && sabha.recentActivities.length > 0 ? (
                      sabha.recentActivities.slice(0, 2).map((activity, idx) => (
                        <div key={idx} className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">{activity.action}</span>
                          <span className="font-medium">{activity.count}</span>
                        </div>
                      ))
                    ) : (
                      <div className="text-sm text-muted-foreground">No recent activity</div>
                    )}
                  </div>
                </div>

                <Button variant="outline" className="w-full mt-4">
                  View Details
                </Button>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      {filteredGramSabhas.length === 0 && (
        <GlassCard className="p-12 text-center">
          <MapPin className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">No Gram Sabhas Found</h3>
          <p className="text-muted-foreground">
            No Gram Sabhas match your current search and filter criteria.
          </p>
        </GlassCard>
      )}

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <GlassCard className="text-center p-6">
          <Users className="mx-auto mb-3 h-10 w-10 text-primary" />
          <h3 className="mb-1 font-heading text-3xl font-bold text-foreground">
            {gramSabhas.reduce((sum, sabha) => sum + sabha.totalBeneficiaries, 0)}
          </h3>
          <p className="text-sm text-muted-foreground font-medium">Total Beneficiaries</p>
        </GlassCard>
        <GlassCard className="text-center p-6">
          <CheckCircle className="mx-auto mb-3 h-10 w-10 text-success" />
          <h3 className="mb-1 font-heading text-3xl font-bold text-foreground">
            {gramSabhas.reduce((sum, sabha) => sum + sabha.verifiedBeneficiaries, 0)}
          </h3>
          <p className="text-sm text-muted-foreground font-medium">Verified</p>
        </GlassCard>
        <GlassCard className="text-center p-6">
          <TrendingUp className="mx-auto mb-3 h-10 w-10 text-accent" />
          <h3 className="mb-1 font-heading text-3xl font-bold text-foreground">
            {Math.round((gramSabhas.reduce((sum, sabha) => sum + sabha.verifiedBeneficiaries, 0) /
                        gramSabhas.reduce((sum, sabha) => sum + sabha.totalBeneficiaries, 0)) * 100)}%
          </h3>
          <p className="text-sm text-muted-foreground font-medium">Avg Verification Rate</p>
        </GlassCard>
        <GlassCard className="text-center p-6">
          <Calendar className="mx-auto mb-3 h-10 w-10 text-primary" />
          <h3 className="mb-1 font-heading text-3xl font-bold text-foreground">
            {gramSabhas.filter(s => s.status === "active").length}
          </h3>
          <p className="text-sm text-muted-foreground font-medium">Active Gram Sabhas</p>
        </GlassCard>
      </div>
    </motion.div>
  );
};

export default GramSabha;