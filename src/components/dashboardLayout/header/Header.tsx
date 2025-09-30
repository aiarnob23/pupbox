import SvgFooterDog from '@/components/ui/icons/DogFooter';
import SvgShoppingCart from '@/components/ui/icons/ShoppingCart';
import SvgUserProfile from '@/components/ui/icons/UserProfile';
import React from 'react';

const DashboardHeader = () => {
  return (
    <header className="bg-[#E7EDEF] sticky  top-0 z-50 flex w-full items-center">
      <div className="flex h-(--header-height) w-full justify-between  items-center gap-2 px-4">
        <div className='flex  items-center gap-4 '>
          <SvgFooterDog />
          <h1>Happy Pup Box</h1>
        </div>
        <div className='flex items-center gap-3'>
          <div className='p-1 rounded-full bg-primary '>
            <SvgShoppingCart />
          </div>
         <SvgUserProfile/>
        </div>
      </div>
    </header>
  );
};

export default DashboardHeader;