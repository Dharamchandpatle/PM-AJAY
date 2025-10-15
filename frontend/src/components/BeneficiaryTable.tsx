import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { type SabhaApplication } from "@/data/mockApplications";
import { Eye } from "lucide-react";

interface BeneficiaryTableProps {
  applications: SabhaApplication[];
  onViewDetails: (application: SabhaApplication) => void;
  onStatusUpdate: (id: string, status: string) => void;
}

const BeneficiaryTable = ({ applications, onViewDetails, onStatusUpdate }: BeneficiaryTableProps) => {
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
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Beneficiary Name</TableHead>
            <TableHead>Scheme</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Submission Date</TableHead>
            <TableHead>Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {applications.map((application) => (
            <TableRow key={application.id}>
              <TableCell className="font-medium">{application.beneficiaryName}</TableCell>
              <TableCell>{application.scheme}</TableCell>
              <TableCell>
                <Badge className={getStatusColor(application.status)}>
                  {application.status}
                </Badge>
              </TableCell>
              <TableCell>{new Date(application.submissionDate).toLocaleDateString()}</TableCell>
              <TableCell>
                <div className="flex space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onViewDetails(application)}
                  >
                    <Eye className="h-4 w-4 mr-1" />
                    View Details
                  </Button>
                  {application.status === "Pending" && (
                    <>
                      <Button
                        variant="default"
                        size="sm"
                        onClick={() => onStatusUpdate(application.id, "Approved by Sabha")}
                      >
                        Approve
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => onStatusUpdate(application.id, "Rejected")}
                      >
                        Reject
                      </Button>
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => onStatusUpdate(application.id, "Forwarded to District")}
                      >
                        Forward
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
  );
};

export default BeneficiaryTable;