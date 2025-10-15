import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { type SabhaApplication } from "@/data/mockApplications";
import { FileText, MapPin, Phone } from "lucide-react";

interface ApprovalModalProps {
  application: SabhaApplication | null;
  isOpen: boolean;
  onClose: () => void;
  onStatusUpdate: (id: string, status: string, remarks?: string) => void;
}

const ApprovalModal = ({ application, isOpen, onClose, onStatusUpdate }: ApprovalModalProps) => {
  if (!application) return null;

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Pending": return "bg-yellow-100 text-yellow-800";
      case "Approved by Sabha": return "bg-green-100 text-green-800";
      case "Forwarded to District": return "bg-blue-100 text-blue-800";
      case "Rejected": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const handleStatusUpdate = (status: string) => {
    onStatusUpdate(application.id, status);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Application Details</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Basic Info */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-600">Beneficiary Name</label>
              <p className="text-lg font-semibold">{application.beneficiaryName}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-600">Scheme</label>
              <p className="text-lg">{application.scheme}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-600">Status</label>
                                    <Badge className={getStatusColor(application.status)}>
                        {application.status}
                      </Badge>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-600">Submission Date</label>
              <p>{new Date(application.submissionDate).toLocaleDateString()}</p>
            </div>
          </div>

          <Separator />

          {/* Contact & Location */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center space-x-2">
              <Phone className="h-4 w-4 text-gray-400" />
              <div>
                <label className="text-sm font-medium text-gray-600">Phone</label>
                <p>{application.phone}</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <MapPin className="h-4 w-4 text-gray-400" />
              <div>
                <label className="text-sm font-medium text-gray-600">Location</label>
                <p>{application.village}, {application.district}</p>
              </div>
            </div>
          </div>

          <Separator />

          {/* Field Officer Recommendation */}
          <div>
            <label className="text-sm font-medium text-gray-600">Field Officer Recommendation</label>
            <p className="mt-1 p-3 bg-blue-50 rounded-lg">{application.fieldOfficerRecommendation}</p>
          </div>

          {/* Remarks */}
          {application.remarks && (
            <div>
              <label className="text-sm font-medium text-gray-600">Remarks</label>
              <p className="mt-1 p-3 bg-gray-50 rounded-lg">{application.remarks}</p>
            </div>
          )}

          {/* Documents */}
          <div>
            <label className="text-sm font-medium text-gray-600 mb-2 block">Submitted Documents</label>
            <div className="grid grid-cols-1 gap-2">
              {application.documents.map((doc, index) => (
                <div key={index} className="flex items-center space-x-2 p-2 border rounded-lg">
                  <FileText className="h-4 w-4 text-gray-400" />
                  <span className="text-sm">{doc}</span>
                  <Button variant="outline" size="sm" className="ml-auto">
                    View
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <DialogFooter>
          {application.status === "Pending" && (
            <div className="flex space-x-2">
              <Button variant="destructive" onClick={() => handleStatusUpdate("Rejected")}>
                Reject
              </Button>
              <Button variant="secondary" onClick={() => handleStatusUpdate("Forwarded to District")}>
                Forward to District
              </Button>
              <Button onClick={() => handleStatusUpdate("Approved by Sabha")}>
                Approve
              </Button>
            </div>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ApprovalModal;