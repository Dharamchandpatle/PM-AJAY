import { GlassCard } from "@/components/GlassCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { useAdminAuth } from "@/hooks/useAdminAuth";
import { motion } from "framer-motion";
import { Calendar, DollarSign, Edit, Eye, Plus, Search, Target, TrendingUp, Users } from "lucide-react";
import { useState } from "react";

const Schemes = () => {
  const { schemes } = useAdminAuth();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedScheme, setSelectedScheme] = useState(null);

  const filteredSchemes = schemes.filter(scheme =>
    scheme.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    scheme.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    scheme.ministry.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusBadge = (status) => {
    const statusConfig = {
      Active: { variant: "default", color: "text-success" },
      Inactive: { variant: "secondary", color: "text-muted-foreground" }
    };
    return (
      <Badge variant={statusConfig[status].variant}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    );
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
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
          Scheme Management
        </h1>
        <p className="text-lg text-muted-foreground">
          Monitor scheme performance, budget utilization, and beneficiary coverage across all programs
        </p>
      </div>

      {/* Search and Add */}
      <GlassCard className="p-6">
        <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search schemes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button className="flex items-center gap-2">
            <Plus className="h-4 w-4" />
            Add New Scheme
          </Button>
        </div>
      </GlassCard>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <GlassCard className="text-center p-6">
          <Target className="mx-auto mb-3 h-10 w-10 text-primary" />
          <h3 className="mb-1 font-heading text-3xl font-bold text-foreground">
            {schemes.length}
          </h3>
          <p className="text-sm text-muted-foreground font-medium">Total Schemes</p>
        </GlassCard>
        <GlassCard className="text-center p-6">
          <DollarSign className="mx-auto mb-3 h-10 w-10 text-success" />
          <h3 className="mb-1 font-heading text-3xl font-bold text-foreground">
            {formatCurrency(schemes.reduce((sum, scheme) => sum + scheme.budget, 0))}
          </h3>
          <p className="text-sm text-muted-foreground font-medium">Total Budget</p>
        </GlassCard>
        <GlassCard className="text-center p-6">
          <Users className="mx-auto mb-3 h-10 w-10 text-accent" />
          <h3 className="mb-1 font-heading text-3xl font-bold text-foreground">
            {schemes.reduce((sum, scheme) => sum + scheme.beneficiariesCovered, 0).toLocaleString()}
          </h3>
          <p className="text-sm text-muted-foreground font-medium">Beneficiaries Covered</p>
        </GlassCard>
        <GlassCard className="text-center p-6">
          <TrendingUp className="mx-auto mb-3 h-10 w-10 text-primary" />
          <h3 className="mb-1 font-heading text-3xl font-bold text-foreground">
            {Math.round((schemes.reduce((sum, scheme) => sum + scheme.beneficiariesCovered, 0) /
                        schemes.reduce((sum, scheme) => sum + scheme.targetBeneficiaries, 0)) * 100)}%
          </h3>
          <p className="text-sm text-muted-foreground font-medium">Coverage Rate</p>
        </GlassCard>
      </div>

      {/* Schemes Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredSchemes.map((scheme, index) => (
          <motion.div
            key={scheme.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <GlassCard className="p-6 hover:scale-105 transition-transform duration-200">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-foreground mb-1">{scheme.name}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{scheme.description}</p>
                  <div className="flex items-center gap-2">
                    {getStatusBadge(scheme.status)}
                    <span className="text-xs text-muted-foreground">{scheme.ministry}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setSelectedScheme(scheme)}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl">
                      <DialogHeader>
                        <DialogTitle>{selectedScheme?.name} - Details</DialogTitle>
                      </DialogHeader>
                      {selectedScheme && (
                        <div className="space-y-6">
                          <div className="grid grid-cols-2 gap-6">
                            <Card>
                              <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                  <DollarSign className="h-5 w-5" />
                                  Budget & Financials
                                </CardTitle>
                              </CardHeader>
                              <CardContent className="space-y-4">
                                <div>
                                  <label className="text-sm font-medium">Total Budget</label>
                                  <p className="text-2xl font-bold text-primary">{formatCurrency(selectedScheme.budget)}</p>
                                </div>
                                <div>
                                  <label className="text-sm font-medium">Utilized</label>
                                  <p className="text-lg font-semibold text-success">{formatCurrency(selectedScheme.utilizedBudget)}</p>
                                  <Progress
                                    value={(selectedScheme.utilizedBudget / selectedScheme.budget) * 100}
                                    className="mt-2"
                                  />
                                </div>
                                <div>
                                  <label className="text-sm font-medium">Remaining</label>
                                  <p className="text-lg font-semibold text-accent">
                                    {formatCurrency(selectedScheme.budget - selectedScheme.utilizedBudget)}
                                  </p>
                                </div>
                              </CardContent>
                            </Card>

                            <Card>
                              <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                  <Users className="h-5 w-5" />
                                  Beneficiary Coverage
                                </CardTitle>
                              </CardHeader>
                              <CardContent className="space-y-4">
                                <div>
                                  <label className="text-sm font-medium">Target Beneficiaries</label>
                                  <p className="text-2xl font-bold text-primary">{selectedScheme.targetBeneficiaries.toLocaleString()}</p>
                                </div>
                                <div>
                                  <label className="text-sm font-medium">Covered</label>
                                  <p className="text-lg font-semibold text-success">{selectedScheme.beneficiariesCovered.toLocaleString()}</p>
                                  <Progress
                                    value={(selectedScheme.beneficiariesCovered / selectedScheme.targetBeneficiaries) * 100}
                                    className="mt-2"
                                  />
                                </div>
                                <div>
                                  <label className="text-sm font-medium">Coverage Rate</label>
                                  <p className="text-lg font-semibold text-accent">
                                    {Math.round((selectedScheme.beneficiariesCovered / selectedScheme.targetBeneficiaries) * 100)}%
                                  </p>
                                </div>
                              </CardContent>
                            </Card>
                          </div>

                          <Card>
                            <CardHeader>
                              <CardTitle className="flex items-center gap-2">
                                <Calendar className="h-5 w-5" />
                                Timeline & Implementation
                              </CardTitle>
                            </CardHeader>
                            <CardContent>
                              <div className="grid grid-cols-3 gap-4">
                                <div>
                                  <label className="text-sm font-medium">Launch Date</label>
                                  <p className="text-sm text-muted-foreground">{selectedScheme.launchDate}</p>
                                </div>
                                <div>
                                  <label className="text-sm font-medium">End Date</label>
                                  <p className="text-sm text-muted-foreground">{selectedScheme.endDate}</p>
                                </div>
                                <div>
                                  <label className="text-sm font-medium">Duration</label>
                                  <p className="text-sm text-muted-foreground">{selectedScheme.duration}</p>
                                </div>
                              </div>
                            </CardContent>
                          </Card>

                          <Card>
                            <CardHeader>
                              <CardTitle>Implementation Status</CardTitle>
                            </CardHeader>
                            <CardContent>
                              <div className="space-y-3">
                                {selectedScheme.implementationStatus.map((status, idx) => (
                                  <div key={idx} className="flex items-center justify-between">
                                    <span className="text-sm">{status.state}</span>
                                    <div className="flex items-center gap-2">
                                      <Progress value={status.progress} className="w-24" />
                                      <span className="text-sm font-medium">{status.progress}%</span>
                                    </div>
                                  </div>
                                ))}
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
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-sm text-muted-foreground">Budget</p>
                  <p className="text-lg font-bold text-primary">{formatCurrency(scheme.budget)}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Beneficiaries</p>
                  <p className="text-lg font-bold text-accent">{scheme.beneficiariesCovered.toLocaleString()}</p>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-medium">Budget Utilization</span>
                    <span className="text-sm text-muted-foreground">
                      {Math.round((scheme.utilizedBudget / scheme.budget) * 100)}%
                    </span>
                  </div>
                  <Progress value={(scheme.utilizedBudget / scheme.budget) * 100} className="h-2" />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-medium">Coverage Progress</span>
                    <span className="text-sm text-muted-foreground">
                      {Math.round((scheme.beneficiariesCovered / scheme.targetBeneficiaries) * 100)}%
                    </span>
                  </div>
                  <Progress value={(scheme.beneficiariesCovered / scheme.targetBeneficiaries) * 100} className="h-2" />
                </div>
              </div>

              <div className="flex items-center justify-between mt-4 pt-4 border-t">
                <div className="text-sm text-muted-foreground">
                  <Calendar className="inline h-3 w-3 mr-1" />
                  {scheme.launchDate} - {scheme.endDate}
                </div>
                <Badge variant="outline">{scheme.duration}</Badge>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      {filteredSchemes.length === 0 && (
        <GlassCard className="p-12 text-center">
          <Target className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">No Schemes Found</h3>
          <p className="text-muted-foreground">
            No schemes match your search criteria.
          </p>
        </GlassCard>
      )}
    </motion.div>
  );
};

export default Schemes;