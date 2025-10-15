import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import useOfficerAuth from "@/hooks/useOfficerAuth";
import { ClipboardCheck, Mail, MapPin, Phone, ShieldCheck, Users } from "lucide-react";

const OfficerProfilePage = () => {
  const { officer, activities } = useOfficerAuth();

  if (!officer) {
    return (
      <div className="rounded-lg border border-border/60 bg-white p-8 text-center text-sm text-muted-foreground">
        Officer session not found. Please sign in again.
      </div>
    );
  }

  const recentActivities = activities.slice(0, 8);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Officer Profile</h1>
          <p className="text-sm text-muted-foreground">Personal briefing and recent field activity log</p>
        </div>
        <Badge variant="outline" className="w-fit gap-2 text-sm">
          <ShieldCheck className="h-4 w-4" /> Field Operations – Active
        </Badge>
      </div>

      <div className="grid gap-4 lg:grid-cols-[2fr,1fr]">
        <Card className="border border-border/60">
          <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <Avatar className="h-16 w-16 border border-border/60">
                <AvatarImage src={officer.avatarUrl} alt={officer.name} />
                <AvatarFallback>{officer.name.slice(0, 2).toUpperCase()}</AvatarFallback>
              </Avatar>
              <div>
                <CardTitle className="text-xl font-semibold text-foreground">{officer.name}</CardTitle>
                <p className="text-sm text-muted-foreground">{officer.designation}</p>
              </div>
            </div>
            <div className="grid gap-2 text-xs text-muted-foreground">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span>District: <span className="font-medium text-foreground">{officer.district}</span></span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span>{officer.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span>{officer.phone}</span>
              </div>
            </div>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-border/60 bg-muted/30 p-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Users className="h-4 w-4" />
                Beneficiaries verified
              </div>
              <p className="mt-2 text-3xl font-semibold text-foreground">{officer.totalVerified}</p>
            </div>
            <div className="rounded-lg border border-border/60 bg-muted/30 p-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <ClipboardCheck className="h-4 w-4" />
                Pending reviews
              </div>
              <p className="mt-2 text-3xl font-semibold text-foreground">{officer.pendingReviews}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-border/60">
          <CardHeader>
            <CardTitle className="text-lg">Operational overview</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm text-muted-foreground">
            <div>
              <p className="font-medium text-foreground">District focus</p>
              <p>Primary coverage area spans Patna urban and peri-urban clusters, focusing on housing and livelihood schemes.</p>
            </div>
            <div>
              <p className="font-medium text-foreground">Key responsibilities</p>
              <ul className="mt-1 list-disc space-y-1 pl-4">
                <li>Conduct door-step verification for centrally sponsored schemes.</li>
                <li>Coordinate with block development office for approvals.</li>
                <li>Maintain final documentation for funding release.</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border border-border/60">
        <CardHeader>
          <CardTitle className="text-lg">Recent field activity</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Beneficiary</TableHead>
                <TableHead>Action</TableHead>
                <TableHead>Scheme</TableHead>
                <TableHead>District</TableHead>
                <TableHead>Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentActivities.map(activity => (
                <TableRow key={activity.id}>
                  <TableCell>{activity.beneficiaryName}</TableCell>
                  <TableCell>{activity.action}</TableCell>
                  <TableCell>{activity.scheme}</TableCell>
                  <TableCell>{activity.district}</TableCell>
                  <TableCell>{new Date(activity.timestamp).toLocaleString()}</TableCell>
                </TableRow>
              ))}
              {recentActivities.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="text-center text-sm text-muted-foreground">
                    No recorded activity in the current sync window.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default OfficerProfilePage;
