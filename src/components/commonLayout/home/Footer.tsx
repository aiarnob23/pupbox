
import SvgFooterDog from '@/components/ui/icons/DogFooter';
import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-[#90AEB4] text-black w-full mt-24">
      {/* Main footer content */}
      <div className="px-4 sm:px-6 lg:px-8 xl:px-20 py-8 sm:py-12">
        <div className="w-full">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {/* Logo/Brand Section */}
            <div className="col-span-1 sm:col-span-2 lg:col-span-1">
              <div className="flex items-center gap-2 mb-4 justify-center sm:justify-start">
                <div className="w-8 h-8 sm:w-10 sm:h-10  rounded flex items-center justify-center shadow-sm">
                  <span className="font-bold text-sm sm:text-base"><SvgFooterDog/></span>
                </div>
                <h3 className="text-lg sm:text-xl font-semibold">Happy Pup Box</h3>
              </div>
            </div>

            {/* Home Section */}
            <div className="col-span-1">
              <h4 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 text-center sm:text-left">
                Home
              </h4>
              <ul className="space-y-1.5 sm:space-y-2 text-center sm:text-left">
                <li>
                  <a
                    href="#"
                    className="text-sm sm:text-base hover:text-gray-700 transition-colors duration-200 block py-1"
                  >
                    Shop
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-sm sm:text-base hover:text-gray-700 transition-colors duration-200 block py-1"
                  >
                    Build A Box
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-sm sm:text-base hover:text-gray-700 transition-colors duration-200 block py-1"
                  >
                    Membership
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-sm sm:text-base hover:text-gray-700 transition-colors duration-200 block py-1"
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-sm sm:text-base hover:text-gray-700 transition-colors duration-200 block py-1"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            {/* Solutions Section */}
            <div className="col-span-1">
              <h4 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 text-center sm:text-left">
                Solutions
              </h4>
              <ul className="space-y-1.5 sm:space-y-2 text-center sm:text-left">
                <li>
                  <a
                    href="#"
                    className="text-sm sm:text-base hover:text-gray-700 transition-colors duration-200 block py-1"
                  >
                    Shipping Info
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-sm sm:text-base hover:text-gray-700 transition-colors duration-200 block py-1"
                  >
                    Returns & Exchanges
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-sm sm:text-base hover:text-gray-700 transition-colors duration-200 block py-1"
                  >
                    Copyright
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-sm sm:text-base hover:text-gray-700 transition-colors duration-200 block py-1"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-sm sm:text-base hover:text-gray-700 transition-colors duration-200 block py-1"
                  >
                    FAQs
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact Section */}
            <div className="col-span-1 sm:col-span-2 lg:col-span-1">
              <h4 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 text-center sm:text-left">
                Contact
              </h4>
              <div className="space-y-2 text-center sm:text-left">
                <p className="text-sm sm:text-base">
                  <a
                    href="mailto:happypupbox@GMAIL.COM"
                    className="hover:text-gray-700 transition-colors duration-200 break-all"
                  >
                    happypupbox@GMAIL.COM
                  </a>
                </p>
                <p className="text-sm sm:text-base">
                  <a
                    href="tel:+8716674598"
                    className="hover:text-gray-700 transition-colors duration-200"
                  >
                    +8716674598
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="bg-primary px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
        <div className="w-full max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4">
          <p className="text-xs sm:text-sm text-slate-300 text-center sm:text-left order-2 sm:order-1">
            Copyright © 2024 Happy Pup Box. All rights reserved.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-6 order-1 sm:order-2">
            <a
              href="#"
              className="text-xs sm:text-sm text-slate-300 hover:text-white transition-colors duration-200 text-center"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-xs sm:text-sm text-slate-300 hover:text-white transition-colors duration-200 text-center"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
