'use client';
import { ShoppingCart, Package } from 'lucide-react';
import Image from 'next/image';

export default function BoxSuccessModal() {
  return (
    <div className="h-screen flex pt-24 items-start justify-center bg-[#F6F6F6]">
      {/* Modal */}
      <div className=" rounded-2xl w-full shadow-md p-8 max-w-md  text-center bg-white z-10 transform hover:scale-105 transition-transform duration-300">
        {/* Success Icon */}
        <div className="mb-6">
          <div className="inline-flex items-center justify-center w-20 h-20  bg-[#F7F5F2] rounded-full p-2 shadow-lg">
            <Image src={'/success.svg'} height={100} width={100} alt="success" />
          </div>
        </div>

        {/* Title */}
        <h2 className="text-2xl font-bold text-gray-900 mb-3">Box Created Successfully</h2>

        {/* Description */}
        <p className="text-gray-600 mb-8 text-sm leading-relaxed">
          Your custom box with 5 items is ready to go
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button className="flex items-center text-nowrap justify-center gap-2 bg-[#FCB529] hover:bg-orange-300  px-6 py-2 rounded-lg font-medium transition-colors duration-200 shadow-lg hover:shadow-xl">
            <Package className="w-4 h-4" />
            Create Another Box
          </button>

          <button className="flex items-center justify-center text-nowrap gap-2 border-[#FCB529] bg-white hover:bg-gray-50 text-gray-700 px-6 py-2 rounded-lg font-medium border-2  transition-colors duration-200">
            <ShoppingCart className="w-4 h-4" />
            Go to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
