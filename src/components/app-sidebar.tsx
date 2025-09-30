"use client";

import * as React from "react";


import { NavMain } from "@/components/nav-main";

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";

import { BrandLogo } from "./brand-logo.tsx";
import SvgElement from "./ui/icons/Elements";
import SvgElementTimer from "./ui/icons/ElementTimer";
import SvgElementBox from "./ui/icons/ElementBox";
import SvgElementAi from "./ui/icons/ElementAi";
import SvgELementGroup from "./ui/icons/ElementGroup";
import SvgElementUser from "./ui/icons/ElementUser";
import SvgELementSetting from "./ui/icons/ElementSetting";
import SvgELementCalender from "./ui/icons/ElementCalender";
import SvgElementStar from "./ui/icons/ElementStar";


// This is sample data.
const data = {
  navMain: [
    {
      title: "Dashboard",
      url: "/dashboard",
      icon: <SvgElement/>,
    },
    {
      title: "Pup Profile",
      url: "/dashboard/pup-profile",
        icon: <SvgElementTimer/>,
    },
    {
      title: "Build-A-Box",
      url: "/dashboard/build-a-box",
        icon: <SvgElementBox/>,
    },
    {
      title: "AI Training",
      url: "/dashboard/ai-training",
        icon: <SvgElementAi/>,
    },
    {
      title: "Order History",
      url: "/dashboard/order-history",
        icon: <SvgElementTimer/>,
    },
    {
      title: "Pup Loyalty & Reward",
      url: "#",
        icon: <SvgElementStar/>,
    },
    {
      title: "Community",
      url: "#",
        icon: <SvgELementGroup/>,
    },
    {
      title: "Membership",
      url: "#",
        icon: <SvgElementUser/>,
    },
    {
      title: "Calendar ",
      url: "#",
        icon: <SvgELementCalender/>,
    },
    {
      title: "Settings & Support",
      url: "#",
       icon: <SvgELementSetting/>,
    },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar
      collapsible="icon"
      {...props}
      className="top-(--header-height) h-[calc(100svh-var(--header-height))]!  "
    >
      <SidebarHeader>
        <BrandLogo />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  );
}
