import { Badge } from "@/components/ui/badge";
import SvgStandingDog from "@/components/ui/icons/StandingDog";
import React from "react";


const RecentOrders = () => {
  const orders = [
    {
      id: "000ASE",
      date: "30 Aug 25",
      product: "Teddy Bear",
      status: "processing"
    },
    {
      id: "000ASE", 
      date: "30 Aug 25",
      product: "Teddy Bear",
      status: "processing"
    },
    {
      id: "000ASE",
      date: "30 Aug 25", 
      product: "Teddy Bear",
      status: "processing"
    }
  ];

  return (
    <div className="bg-white p-6 rounded-2xl">
      {/* Header with dog icon */}
      <div className="flex items-center gap-3 mb-6">
        <span className="text-2xl">🐕</span>
        <h2 className="text-xl font-semibold text-gray-900">Recent Orders</h2>
      </div>

      {/* Orders Table */}
      <div className="w-full">
        {/* Table Header */}
        <div className="grid grid-cols-4 gap-4 pb-4 border-b border-gray-200">
          <div className="font-semibold text-gray-900">Profile</div>
          <div className="font-semibold text-gray-900">Date</div>
          <div className="font-semibold text-gray-900">Products</div>
          <div className="font-semibold text-gray-900">Status</div>
        </div>

        {/* Table Body */}
        <div className="divide-y divide-gray-100">
          {orders.map((order, index) => (
            <div key={index} className="grid grid-cols-4 gap-4 py-4 items-center">
              {/* Profile Column */}
              <div className="flex items-center gap-3">
                <SvgStandingDog />
                <span className="font-medium text-gray-900">{order.id}</span>
              </div>
              
              {/* Date Column */}
              <div className="text-gray-700">{order.date}</div>
              
              {/* Product Column */}
              <div className="text-gray-700">{order.product}</div>
              
              {/* Status Column */}
              <div>
                <Badge 
                  variant="secondary" 
                  className="bg-gray-100 text-gray-700 hover:bg-gray-100 capitalize"
                >
                  {order.status}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RecentOrders;