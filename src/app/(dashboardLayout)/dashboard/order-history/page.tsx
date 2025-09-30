import OrderCards from "@/components/dashboardLayout/order-history/order-cards/OrderCards";
import InvoiceGiftSections from "@/components/dashboardLayout/order-history/quick-actions/QuickActions";
import RecentOrders from "@/components/dashboardLayout/order-history/recent-orders/RecentOrders";
import { Button } from "@/components/ui/button";
import SvgStandingDog from "@/components/ui/icons/StandingDog";
import React from "react";

const OrderHistory = () => {
  return (
    <div>
      {/* header */}
      <div className="w-full bg-[#FEE8BD] p-6 rounded-2xl flex justify-between items-center">
        <div className="flex  items-center gap-5">
          <SvgStandingDog />
          <div>
            <h1 className="text-primary text-2xl mb-2 font-semibold ">JoJo</h1>
            <p className="text-xl font-normal text-primary">Gold Retriever</p>
          </div>
        </div>
        <Button size={"lg"}>Build Box Active</Button>
      </div>

      {/* order history stats */}
      <div className="bg-white p-6 my-12 rounded-2xl">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-primary mb-2">
            Order History
          </h1>
          <p className="text-subheading">
            Manage your orders, deliveries, and subscription Settings
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Total Orders Card */}
          <div className="bg-gray-200 rounded-lg p-6 flex items-center justify-between">
            <div>
              <h3 className="text-primary font-semibold mb-2">Total Orders</h3>
              <p className="text-3xl font-bold text-primary">3</p>
            </div>
            <div className="text-4xl">📦</div>
          </div>

          {/* Next Delivery Card */}
          <div className="bg-gray-200 rounded-lg p-6 flex items-center justify-between">
            <div>
              <h3 className="text-primary font-semibold mb-2">Next Delivery</h3>
              <p className="text-3xl font-bold text-primary">30 Aug</p>
            </div>
            <div className="text-4xl">🚛</div>
          </div>

          {/* Total Spent Card */}
          <div className="bg-gray-200 rounded-lg p-6 flex items-center justify-between">
            <div>
              <h3 className="text-primary font-semibold mb-2">Total Spent</h3>
              <p className="text-3xl font-bold text-primary">$250.45</p>
            </div>
            <div className="text-4xl">💰</div>
          </div>
        </div>
      </div>
      {/* recent orders + quick actions*/}
      <div className="flex w-full items-start gap-6">
         <div className="flex-2/3">
            <RecentOrders />
         </div>
        <div className="flex-1/3">
             <InvoiceGiftSections/>
        </div>

      </div>
      {/* Order cards */}
      <OrderCards/>
     
    </div>
  );
};

export default OrderHistory;
