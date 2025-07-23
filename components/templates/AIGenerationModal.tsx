import React from 'react';
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Lightbulb } from 'lucide-react';
import Link from 'next/link';

interface AIGenerationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onStartGenerating: () => void;
}

const AIGenerationModal: React.FC<AIGenerationModalProps> = ({ isOpen, onClose, onStartGenerating }) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px] p-6 rounded-lg shadow-lg bg-white">
        <DialogHeader className="flex flex-row items-center space-x-3 mb-4">
          <div className="p-2 bg-green-100 rounded-full">
            <Lightbulb className="w-6 h-6 text-green-600" />
          </div>
          <DialogTitle className="text-xl font-semibold text-gray-900">How might we...</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 text-gray-700 text-base pl-10">
          <p>
            • Write a prompt to generate your form easily
          </p>
          <p>
            • Please provide relevant information to help us better optimize the experience per user goal
          </p>
        </div>
        <div className="flex justify-end mt-6">
          <Link href="/dashboard/templates/chat">
            <Button onClick={onStartGenerating} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md">
              Start generating
            </Button>
          </Link>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AIGenerationModal;
