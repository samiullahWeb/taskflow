
"use client";

import { X } from "lucide-react";
import Button from "@/components/ui/Button";

type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
};

export default function Modal({
  isOpen,
  onClose,
  title,
  children,
}: ModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 py-6">

      <div className="relative w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">

        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-gray-500 transition hover:bg-gray-100 hover:text-gray-900"
        >
          <X size={20} />
        </button>

        {/* Modal Title */}
        <h2 className="pr-10 text-2xl font-bold text-gray-900">
          {title}
        </h2>

        {/* Modal Content */}
        <div className="mt-4 text-gray-600">
          {children}
        </div>

      </div>
    </div>
  );
}
