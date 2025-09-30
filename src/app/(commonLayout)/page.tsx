import Banner from '@/components/commonLayout/home/banner/Banner';
import CustomizePupBoxSection from '@/components/commonLayout/home/CustomizePupBoxSection';
import WhyJoinSection from '@/components/commonLayout/home/WhyJoinSection';
import SimpleSteps from '@/components/commonLayout/home/SimpleSteps/SimpleSteps';
import React from 'react';
import ReleaseItems from '@/components/commonLayout/home/releaseItem/ReleaseItems';
import SellingItems from '@/components/commonLayout/home/sellingItem/SellingItem';

const HomePage = () => {

    return (
        <main>
            <Banner />
            <SellingItems />
            <ReleaseItems />
            <SimpleSteps />
            <CustomizePupBoxSection />
            <WhyJoinSection />
        </main>
    );
};

export default HomePage;
