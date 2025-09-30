import Contents from '@/components/dashboardLayout/overview/contents/Contents';
import WelcomeHeading from '@/components/dashboardLayout/overview/welcome/Welcome';
import React from 'react';

const DashboardOverviewPage = () => {
  return (
    <div className='p-6'><WelcomeHeading />
      <Contents />
    </div>
  );
};

export default DashboardOverviewPage;