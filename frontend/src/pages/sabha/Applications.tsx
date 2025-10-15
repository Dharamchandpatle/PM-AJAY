import ApprovalModal from "@/components/ApprovalModal";
import BeneficiaryTable from "@/components/BeneficiaryTable";
import { GlassCard } from "@/components/GlassCard";
import { type SabhaApplication, type SabhaApplicationStatus } from "@/data/mockApplications";
import { useSabhaAuth } from "@/hooks/useSabhaAuth";
import { motion } from "framer-motion";
import { useState } from "react";

const Applications = () => {
  const { applications, updateApplicationStatus } = useSabhaAuth();
  const [selectedApplication, setSelectedApplication] = useState<SabhaApplication | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleViewDetails = (application: SabhaApplication) => {
    setSelectedApplication(application);
    setIsModalOpen(true);
  };

  const handleStatusUpdate = (id: string, status: string, remarks?: string) => {
    updateApplicationStatus(id, status as SabhaApplicationStatus, remarks);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedApplication(null);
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
          Applications
        </h1>
        <p className="text-lg text-muted-foreground">
          Review and manage scheme applications from Field Officers
        </p>
      </div>

      <GlassCard className="p-8">
        <BeneficiaryTable
          applications={applications}
          onViewDetails={handleViewDetails}
          onStatusUpdate={handleStatusUpdate}
        />
      </GlassCard>

      <ApprovalModal
        application={selectedApplication}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onStatusUpdate={handleStatusUpdate}
      />
    </motion.div>
  );
};

export default Applications;