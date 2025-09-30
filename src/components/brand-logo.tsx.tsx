"use client"

import {
  SidebarMenu,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import Image from "next/image"

export function BrandLogo() {


  return (
    <SidebarMenu className=" group-data-[collapsible=icon]:hidden">
      <SidebarMenuItem>
        <div>
          <Image
            src='/Images/dashboard/sidebar/jojo.jpg'
            alt="Pup"
            width={100}
            height={100}
            className="rounded-full mt-8  flex items-center justify-center mx-auto"
          />
          <h2 className="!text-primary bg-white px-4 py-2 w-2/3 mx-auto rounded-2xl mt-5 text-center">JoJo</h2>
        </div>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}