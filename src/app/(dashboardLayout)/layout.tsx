import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import DashboardHeader from "@/components/dashboardLayout/header/Header";

export default function DashboardLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        
            <body
            >
                <div className="[--header-height:calc(--spacing(14))]">
                <SidebarProvider className="flex flex-col">
                 
                    <DashboardHeader />
                    <div className="flex flex-1">
                         
                        <AppSidebar />
                        
                        <SidebarInset>
                              <SidebarTrigger/>
                            <div className="flex flex-1 flex-col gap-4 p-4">{children}</div>
                        </SidebarInset>
                    </div>
                </SidebarProvider>
            </div>
            </body>
       
    );
}