import { ChevronRight, Eye } from "lucide-react";
import React from "react";

const InvoiceGiftSections = () => {
  return (
    <div className="space-y-6">
      {/* Downloadable Invoices & Receipts Section */}
      <div className="bg-gray-200 p-6 rounded-2xl">
        <div className="flex items-start justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">
            Downloadable Invoices &<br />Receipts
          </h3>
          <span className="text-2xl">🐕</span>
        </div>
        
        {/* Invoice Item */}
        <div className="bg-white p-4 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-gray-900 mb-1">Teddy 1#980</h4>
              <p className="text-sm text-gray-600">See-Lot</p>
            </div>
            <Eye className="w-5 h-5 text-primary" />
          </div>
        </div>
      </div>

      {/* Gift Orders Section */}
      <div className="bg-gray-200 p-6 rounded-2xl">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Gift Orders</h3>
            <p className="text-gray-700">For pup box</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-2xl">🎁</span>
            <ChevronRight className="w-5 h-5 text-gray-600" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvoiceGiftSections;