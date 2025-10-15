import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import type { Beneficiary, VerificationStatus } from "@/data/mockBeneficiaries";
import { MapPin, Phone, User2 } from "lucide-react";

interface BeneficiaryCardProps {
  beneficiary: Beneficiary;
  onView: (beneficiary: Beneficiary) => void;
  onAction: (status: VerificationStatus) => void;
}

const statusTheme: Record<VerificationStatus, string> = {
  Verified: "bg-emerald-50 text-emerald-700",
  Pending: "bg-amber-50 text-amber-700",
  Rejected: "bg-rose-50 text-rose-700",
  "On Hold": "bg-slate-100 text-slate-700"
};

const BeneficiaryCard = ({ beneficiary, onView, onAction }: BeneficiaryCardProps) => (
  <Card className="border border-border/60 shadow-sm transition hover:shadow-md">
    <CardHeader className="flex flex-row items-start justify-between">
      <div>
        <Badge variant="outline" className={statusTheme[beneficiary.status]}>
          {beneficiary.status}
        </Badge>
        <CardTitle className="mt-2 text-lg font-semibold text-foreground">
          {beneficiary.name}
        </CardTitle>
        <p className="text-xs text-muted-foreground">ID: {beneficiary.id}</p>
      </div>
      <Button variant="outline" size="sm" onClick={() => onView(beneficiary)}>
        View Details
      </Button>
    </CardHeader>
    <CardContent className="space-y-2 text-sm text-muted-foreground">
      <div className="flex items-center gap-2">
        <User2 className="h-4 w-4 text-primary" />
        <span>{beneficiary.scheme}</span>
      </div>
      <div className="flex items-center gap-2">
        <Phone className="h-4 w-4 text-primary" />
        <span>{beneficiary.phone}</span>
      </div>
      <div className="flex items-center gap-2">
        <MapPin className="h-4 w-4 text-primary" />
        <span>{beneficiary.village}, {beneficiary.district}</span>
      </div>
      <p>Last updated: {new Date(beneficiary.lastUpdated).toLocaleString()}</p>
    </CardContent>
    <CardFooter className="flex flex-wrap gap-2">
      <Button size="sm" variant="default" onClick={() => onAction("Verified")}>Approve</Button>
      <Button size="sm" variant="secondary" onClick={() => onAction("On Hold")}>Hold</Button>
      <Button size="sm" variant="destructive" onClick={() => onAction("Rejected")}>Reject</Button>
    </CardFooter>
  </Card>
);

export default BeneficiaryCard;
