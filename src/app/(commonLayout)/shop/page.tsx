
import Banner from '@/components/commonLayout/shop/banner/Banner';
import Breadcrumbs from '@/components/commonLayout/shop/breadcrumbs/Breadcrumbs';
import Products from '@/components/commonLayout/shop/products/Products';
import React from 'react';

const Shop = () => {
  return (
    <div>
      <Breadcrumbs/>
      <Banner/>
      <Products/>
    </div>
  );
};

export default Shop;