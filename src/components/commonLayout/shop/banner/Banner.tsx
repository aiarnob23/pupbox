"use client"
import React from "react";
import { Card } from "@/components/ui/card";
import {
 Carousel,
 CarouselContent,
 CarouselItem,
 CarouselNext,
 CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { Button } from "@/components/ui/button";

const carouselItems = [
 {
   img: "/Images/shop/carousel/bg1.jpg",
   title: "🔥 Get 20% Off Best-Sellers",
   desc: "Limited time offer on our most popular pet products. Don't miss out!",
 },
 {
   img: "Images/shop/carousel/bg1.jpg",
   title: "Fresh pup Toys just Dropped",
   desc: "Discover our latest collection of interactive toys for your furry ",
 },
 {
   img: "/Images/shop/carousel/bg1.jpg",
   title: "Upgrade to Gold Membership",
   desc: "NUnlock exclusive rewards, free shipping, and premium pet care tips.",
 },
  {
   img: "/Images/shop/carousel/bg1.jpg",
   title: "Holiday Box Pre-orders Open!",
   desc: "Get festive treats and toys delivered before the holidays arrive. ",
 },
 

];

const Banner = () => {
 const autoplay = React.useRef(
   Autoplay({ delay: 3000, stopOnInteraction: false })
 );

 return (
   <div className="">

     {/* Carousel */}
     <Carousel
       className=""
       opts={{
         loop: true,
         align: "start",
       }}
          plugins={[autoplay.current]}
     >
       <CarouselContent  className="">
         {carouselItems.map((item, index) => (
           <CarouselItem 
             key={index}
             className=""  
           >
             <div className="">
               {/* Background image */}
               <Card
                 className="relative !rounded-none h-[calc(100dvh-150px)] bg-cover bg-center lg:bg-right flex flex-col justify-between p-4 text-dark-primary overflow-hidden"
                 style={{ backgroundImage: `url(${item.img})` }}
               > 
                 {/* Content  */}
                 <div className="relative text-white z-10 flex flex-col h-full justify-center items-center gap-6">
                   <h2 className="heading !text-white">{item.title}</h2>
                   <p className="subheading !text-white !text-sm">{item.desc}</p>
                   <Button size={'lg'}>Shop Now</Button>
                 </div>
               </Card>
             </div>
           </CarouselItem>
         ))}
       </CarouselContent>

       {/* Navigation Arrows */}
       <CarouselPrevious className="absolute left-3 top-1/2 -translate-y-1/2 hover:bg-[#007BFF] hover:text-dark-primary bg-[#B0D6FF] border-0 text-dark-primary cursor-pointer" />
       <CarouselNext className="absolute right-3 top-1/2 -translate-y-1/2 hover:bg-[#007BFF] hover:text-dark-primary bg-[#B0D6FF] border-0 text-dark-primary cursor-pointer" />
     </Carousel>
   </div>
 );
};

export default Banner;