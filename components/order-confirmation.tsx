"use client";

import { Button } from "@/components/ui/button";
import { Package } from "lucide-react";

type OrderConfirmationProps = {
  open: boolean;
  onClose: () => void;
};

export function OrderConfirmation({ open, onClose }: OrderConfirmationProps) {
  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="relative w-full max-w-xl rounded-3xl bg-white p-6 text-center shadow-2xl">
        <h2 className="mb-4 text-2xl font-semibold">Order Confirmed!</h2>

        <div className="mx-auto mb-6 flex h-72 w-full items-center justify-center rounded-3xl border border-slate-200 bg-slate-50 text-slate-700">
          <div className="flex flex-col items-center gap-4">
            <div className="flex h-28 w-28 items-center justify-center rounded-full bg-amber-100 text-amber-700 shadow-inner">
              <Package className="h-16 w-16" />
            </div>
            <p className="max-w-xs text-sm text-slate-600">
              Your order is in processing on its way to dispatch. Thank you for shopping with us!
            </p>
          </div>
        </div>

        <p className="mb-6 text-sm text-slate-600">
          Thank you! Your order request has been received. We will contact you shortly to confirm.
        </p>

        <Button type="button" onClick={onClose} className="w-full">
          Close
        </Button>
      </div>
    </div>
  );
}
