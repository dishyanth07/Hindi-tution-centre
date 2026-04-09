import * as React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface FormModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function FormModal({ isOpen, onClose }: FormModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[900px] h-[90vh] p-0 overflow-hidden">
        <DialogHeader className="p-4 border-b sr-only">
          <DialogTitle>Join Hindi Tuition Centre</DialogTitle>
        </DialogHeader>
        <div className="w-full h-full bg-white">
          <iframe
            src="https://forms.gle/UKWqfKTEnrMFSnX3A"
            className="w-full h-full border-0"
            title="Google Form"
          >
            Loading…
          </iframe>
        </div>
      </DialogContent>
    </Dialog>
  );
}
