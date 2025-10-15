import { GlassCard } from "@/components/GlassCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useSabhaAuth } from "@/hooks/useSabhaAuth";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { useState } from "react";

const Verification = () => {
  const { applications } = useSabhaAuth();
  const [searchTerm, setSearchTerm] = useState("");
  const [schemeFilter, setSchemeFilter] = useState("all");
  const [districtFilter, setDistrictFilter] = useState("all");

  const schemes = [...new Set(applications.map(app => app.scheme))];
  const districts = [...new Set(applications.map(app => app.district))];

  const filteredApplications = applications.filter(app => {
    const matchesSearch = app.beneficiaryName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesScheme = schemeFilter === "all" || app.scheme === schemeFilter;
    const matchesDistrict = districtFilter === "all" || app.district === districtFilter;
    return matchesSearch && matchesScheme && matchesDistrict;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Pending": return "bg-yellow-100 text-yellow-800";
      case "Approved by Sabha": return "bg-green-100 text-green-800";
      case "Forwarded to District": return "bg-blue-100 text-blue-800";
      case "Rejected": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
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
          Verification
        </h1>
        <p className="text-lg text-muted-foreground">
          Verify and validate beneficiary applications
        </p>
      </div>

      {/* Filters */}
      <GlassCard className="p-6">
        <div className="flex flex-col lg:flex-row gap-4 items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              type="text"
              placeholder="Search by beneficiary name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-4">
            <Select value={schemeFilter} onValueChange={setSchemeFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by scheme" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Schemes</SelectItem>
                {schemes.map((scheme) => (
                  <SelectItem key={scheme} value={scheme}>
                    {scheme}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={districtFilter} onValueChange={setDistrictFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by district" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Districts</SelectItem>
                {districts.map((district) => (
                  <SelectItem key={district} value={district}>
                    {district}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </GlassCard>

      {/* Applications List */}
      <div className="grid gap-6">
        {filteredApplications.map((application) => (
          <motion.div
            key={application.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <GlassCard className="p-6 hover:scale-[1.02] transition-transform duration-200">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-foreground">{application.beneficiaryName}</h3>
                  <p className="text-sm text-muted-foreground font-medium">{application.scheme}</p>
                </div>
                <Badge className={getStatusColor(application.status)}>
                  {application.status}
                </Badge>
              </div>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-sm text-muted-foreground">District</p>
                        <p className="font-medium">{application.district}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Village</p>
                        <p className="font-medium">{application.village}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Phone</p>
                        <p className="font-medium">{application.phone}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Submitted</p>
                        <p className="font-medium">{new Date(application.submissionDate).toLocaleDateString()}</p>
                      </div>
                    </div>

                    <div className="mb-4">
                      <p className="text-sm text-gray-600 mb-1">Field Officer Recommendation</p>
                      <p className="text-sm bg-blue-50 p-2 rounded">{application.fieldOfficerRecommendation}</p>
                    </div>

                    <div className="flex justify-between items-center">
                      <div>
                        <p className="text-sm text-gray-600">Documents ({application.documents.length})</p>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {application.documents.slice(0, 3).map((doc, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {doc}
                            </Badge>
                          ))}
                          {application.documents.length > 3 && (
                            <Badge variant="outline" className="text-xs">
                              +{application.documents.length - 3} more
                            </Badge>
                          )}
                        </div>
                      </div>
                      <Button variant="outline" size="sm" className="hover:bg-primary/10">
                        View Documents
                      </Button>
                    </div>
                  </GlassCard>
                </motion.div>
              ))}
            </div>

            {filteredApplications.length === 0 && (
              <GlassCard className="p-12 text-center">
                <p className="text-muted-foreground text-lg">No applications found matching your criteria.</p>
              </GlassCard>
            )}
          </motion.div>
  );
};

export default Verification;