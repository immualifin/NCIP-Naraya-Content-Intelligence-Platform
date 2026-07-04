import { AppSidebar } from "@/components/layout/app-sidebar";
import { AppHeader } from "@/components/layout/app-header";
import { BreadcrumbNav } from "@/components/layout/breadcrumb-nav";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen">
      {/* Sidebar - hidden on mobile, visible on md+ */}
      <div className="hidden md:block">
        <AppSidebar />
      </div>

      {/* Main content area */}
      <div className="md:pl-64">
        <AppHeader />
        <BreadcrumbNav />
        <main className="p-4 md:p-6">{children}</main>
      </div>
    </div>
  );
}
