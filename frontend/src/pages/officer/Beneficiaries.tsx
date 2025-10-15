import BeneficiaryCard from "@/components/BeneficiaryCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { Beneficiary, VerificationStatus } from "@/data/mockBeneficiaries";
import useOfficerAuth from "@/hooks/useOfficerAuth";
import { useMemo, useState } from "react";

const BeneficiariesPage = () => {
  const { beneficiaries, updateBeneficiaryStatus, loading } = useOfficerAuth();
  const [selectedBeneficiary, setSelectedBeneficiary] = useState<Beneficiary | null>(null);
  const [districtFilter, setDistrictFilter] = useState<string>("All");
  const [schemeFilter, setSchemeFilter] = useState<string>("All");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [search, setSearch] = useState("");

  const districts = useMemo(
    () => ["All", ...Array.from(new Set(beneficiaries.map(b => b.district)))],
    [beneficiaries]
  );
  const schemes = useMemo(
    () => ["All", ...Array.from(new Set(beneficiaries.map(b => b.scheme)))],
    [beneficiaries]
  );
  const statuses: VerificationStatus[] = ["Verified", "Pending", "Rejected", "On Hold"];

  const filteredBeneficiaries = useMemo(() => {
    return beneficiaries.filter(item => {
      const matchesSearch = `${item.name} ${item.id} ${item.scheme}`.toLowerCase().includes(search.toLowerCase());
      const matchesDistrict = districtFilter === "All" || item.district === districtFilter;
      const matchesScheme = schemeFilter === "All" || item.scheme === schemeFilter;
      const matchesStatus = statusFilter === "All" || item.status === statusFilter;
      return matchesSearch && matchesDistrict && matchesScheme && matchesStatus;
    });
  }, [beneficiaries, search, districtFilter, schemeFilter, statusFilter]);

  const handleStatusChange = async (id: string, status: VerificationStatus) => {
    const target = beneficiaries.find(b => b.id === id);
    await updateBeneficiaryStatus(id, status, target ?? undefined);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Beneficiaries</h1>
          <p className="text-sm text-muted-foreground">Manage verification workflow for assigned beneficiaries</p>
        </div>
      </div>

      <div className="grid gap-4 rounded-lg border border-border/60 bg-white p-4 shadow-sm md:grid-cols-5">
        <div className="md:col-span-2">
          <Label htmlFor="beneficiary-search" className="text-xs uppercase tracking-wide text-muted-foreground">Search</Label>
          <Input
            id="beneficiary-search"
            placeholder="Name, ID or scheme"
            className="mt-1"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>
        <div>
          <Label className="text-xs uppercase tracking-wide text-muted-foreground">District</Label>
          <Select value={districtFilter} onValueChange={setDistrictFilter}>
            <SelectTrigger className="mt-1">
              <SelectValue placeholder="Select district" />
            </SelectTrigger>
            <SelectContent>
              {districts.map(district => (
                <SelectItem key={district} value={district}>{district}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label className="text-xs uppercase tracking-wide text-muted-foreground">Scheme</Label>
          <Select value={schemeFilter} onValueChange={setSchemeFilter}>
            <SelectTrigger className="mt-1">
              <SelectValue placeholder="Select scheme" />
            </SelectTrigger>
            <SelectContent>
              {schemes.map(scheme => (
                <SelectItem key={scheme} value={scheme}>{scheme}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label className="text-xs uppercase tracking-wide text-muted-foreground">Status</Label>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="mt-1">
              <SelectValue placeholder="Select status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All</SelectItem>
              {statuses.map(status => (
                <SelectItem key={status} value={status}>{status}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filteredBeneficiaries.map(beneficiary => (
          <BeneficiaryCard
            key={beneficiary.id}
            beneficiary={beneficiary}
            onView={setSelectedBeneficiary}
            onAction={(status) => handleStatusChange(beneficiary.id, status)}
          />
        ))}
        {filteredBeneficiaries.length === 0 && (
          <div className="col-span-full rounded-lg border border-dashed border-border/60 bg-white p-8 text-center text-sm text-muted-foreground">
            No beneficiaries match the current filters.
          </div>
        )}
      </div>

      <Dialog open={!!selectedBeneficiary} onOpenChange={(open) => !open && setSelectedBeneficiary(null)}>
        <DialogContent className="max-w-xl">
          <DialogHeader>
            <DialogTitle>Beneficiary details</DialogTitle>
            <DialogDescription>Review documentation before final verification.</DialogDescription>
          </DialogHeader>
          {selectedBeneficiary && (
            <div className="space-y-4 text-sm text-muted-foreground">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-base font-semibold text-foreground">{selectedBeneficiary.name}</p>
                  <p>ID: {selectedBeneficiary.id}</p>
                </div>
                <Badge>{selectedBeneficiary.status}</Badge>
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                <div>
                  <p className="font-medium text-foreground">Aadhaar</p>
                  <p>{selectedBeneficiary.aadhaar}</p>
                </div>
                <div>
                  <p className="font-medium text-foreground">Scheme</p>
                  <p>{selectedBeneficiary.scheme}</p>
                </div>
                <div>
                  <p className="font-medium text-foreground">District</p>
                  <p>{selectedBeneficiary.district}</p>
                </div>
                <div>
                  <p className="font-medium text-foreground">Village</p>
                  <p>{selectedBeneficiary.village}</p>
                </div>
              </div>
              <div>
                <p className="font-medium text-foreground">Income source</p>
                <p>{selectedBeneficiary.incomeSource}</p>
              </div>
              <div>
                <p className="font-medium text-foreground">Documents</p>
                <div className="mt-1 flex flex-wrap gap-2">
                  {selectedBeneficiary.documents.map(document => (
                    <Badge key={document} variant="secondary">{document}</Badge>
                  ))}
                </div>
              </div>
              <div>
                <p className="font-medium text-foreground">Remarks</p>
                <p>{selectedBeneficiary.remarks ?? "-"}</p>
              </div>
              <div className="flex gap-2 pt-2">
                <Button
                  size="sm"
                  onClick={() => {
                    handleStatusChange(selectedBeneficiary.id, "Verified");
                    setSelectedBeneficiary(null);
                  }}
                >
                  Approve
                </Button>
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => {
                    handleStatusChange(selectedBeneficiary.id, "On Hold");
                    setSelectedBeneficiary(null);
                  }}
                >
                  Hold
                </Button>
                <Button
                  size="sm"
                  variant="destructive"
                  onClick={() => {
                    handleStatusChange(selectedBeneficiary.id, "Rejected");
                    setSelectedBeneficiary(null);
                  }}
                >
                  Reject
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {loading && (
        <div className="text-xs text-muted-foreground">Synchronising latest data…</div>
      )}
    </div>
  );
};

export default BeneficiariesPage;
