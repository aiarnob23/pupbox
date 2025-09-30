import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Eye, RefreshCw, Calendar, Package } from "lucide-react";
import React from "react";

const OrderCards = () => {
  const orders = [
    {
      id: "#1234",
      date: "Aug 20, 2025",
      status: "Delivered",
      statusColor: "bg-green-100 text-green-700",
      items: 4,
      total: "$45.99",
      products: [
        "2x Organic Apples",
        "1x Fresh Bread",
        "+2 more items"
      ]
    },
    {
      id: "#1234", 
      date: "Aug 20, 2025",
      status: "Processing",
      statusColor: "bg-orange-100 text-orange-700",
      items: 4,
      total: "$45.99",
      products: [
        "2x Organic Apples",
        "1x Fresh Bread", 
        "+2 more items"
      ]
    }
  ];

  return (
    <div className="space-y-6">
      {orders.map((order, index) => (
        <div key={index} className="bg-white mt-10 border border-gray-200 rounded-lg p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Package className="w-5 h-5 text-white" />
              </div>
              <div className="">
                <h3 className="font-semibold text-gray-900 mb-2">Order {order.id}</h3>
                <div className="flex items-center gap-1 text-sm text-gray-600">
                  <Calendar className="w-4 h-4" />
                  <span>{order.date}</span>
                </div>
              </div>
            </div>
            <Badge className={`${order.statusColor} border-0 font-medium`}>
              {order.status} {order.status === "Delivered" ? "✅" : "📦"}
            </Badge>
          </div>

          {/* Order Summary */}
          <div className="flex border-t pt-4 border-primary/20 items-center gap-6 mb-4 text-sm text-gray-700">
            <div className="flex items-center gap-1">
              <Package className="w-4 h-4" />
              <span>Items: {order.items}</span>
            </div>
            <div className="font-semibold">
              Total: {order.total}
            </div>
          </div>

          {/* Products List */}
          <div className="mb-6 space-y-1">
            {order.products.map((product, productIndex) => (
              <div key={productIndex} className="text-gray-700">
                {product}
              </div>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex border-t pt-4 border-primary/20 items-center justify-between">
            <Button 
              variant="outline" 
              className="text-primary !px-12"
            >
              <Eye className="w-4 h-4 mr-2" />
              View Details
            </Button>
            <Button 
              className="bg-primary !px-12"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Reorder Box
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default OrderCards;