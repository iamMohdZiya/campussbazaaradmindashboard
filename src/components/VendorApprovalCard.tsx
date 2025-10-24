import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Check, X } from "lucide-react";
import { toast } from "@/hooks/use-toast";

interface VendorApprovalCardProps {
  id: string;
  vendorName: string;
  email: string;
  stallName: string;
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
}

export const VendorApprovalCard = ({
  id,
  vendorName,
  email,
  stallName,
  onApprove,
  onReject,
}: VendorApprovalCardProps) => {
  const handleApprove = () => {
    // TODO: API call to approve vendor
    onApprove(id);
    toast({
      title: "Vendor Approved",
      description: `${vendorName} has been approved successfully.`,
    });
  };

  const handleReject = () => {
    // TODO: API call to reject vendor
    onReject(id);
    toast({
      title: "Vendor Rejected",
      description: `${vendorName}'s application has been rejected.`,
      variant: "destructive",
    });
  };

  return (
    <Card className="p-4 hover:shadow-md transition-shadow">
      <div className="space-y-3">
        <div>
          <h4 className="font-semibold">{vendorName}</h4>
          <p className="text-sm text-muted-foreground">{email}</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-muted-foreground">Stall:</span>
          <span className="text-sm font-medium">{stallName}</span>
        </div>
        <div className="flex gap-2 pt-2">
          <Button size="sm" className="flex-1" onClick={handleApprove}>
            <Check className="h-4 w-4 mr-1" />
            Approve
          </Button>
          <Button size="sm" variant="outline" className="flex-1" onClick={handleReject}>
            <X className="h-4 w-4 mr-1" />
            Reject
          </Button>
        </div>
      </div>
    </Card>
  );
};
