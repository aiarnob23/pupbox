import Footer from '@/components/commonLayout/home/Footer';
import Navbar from '@/components/commonLayout/navbar/Navbar';
import React from 'react';

export default function CommonLayout({ children }: { children: React.ReactNode }) {
    return (
        <main className="h-full ">
            <Navbar/>
            {children}
            <Footer />
        </main>
    );
}