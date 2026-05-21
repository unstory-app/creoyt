import { auth } from "@/auth";
import { AppSidebar } from "@/components/app-sidebar";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { redirect } from "next/navigation";

export const metadata = {
  title: "Dashboard",
};

export default async function Layout({ children }) {
  const session = await auth();

  if (!session?.user) {
    redirect("/join");
    return null;
  }

  return (
    <SidebarProvider className="relative overflow-hidden bg-background">
      <AppSidebar />
      <SidebarInset
        variant="inset"
        className="flex flex-col flex-1 relative z-0"
      >
        <DashboardHeader />
        <div className="flex-1 p-4 md:p-6">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
