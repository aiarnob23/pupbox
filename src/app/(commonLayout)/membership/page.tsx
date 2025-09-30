import Banner from '@/components/commonLayout/membership/banner/Baner';
import Breadcrumbs from '@/components/commonLayout/membership/breadcrumb/Breadcrumb';
import { FAQ } from '@/components/commonLayout/membership/faq/Faq';
import MembershipBenefits from '@/components/commonLayout/membership/membership-benefits/MembershipBenefits';
import MembershipPlans from '@/components/commonLayout/membership/membership-plans/MembeshipPlans';
import React from 'react';

const Membership = () => {
  return (
    <div>
        <Breadcrumbs/>
        <Banner/>
        <MembershipPlans/>
        <MembershipBenefits/>
        <FAQ/>
    </div>
  );
};

export default Membership;