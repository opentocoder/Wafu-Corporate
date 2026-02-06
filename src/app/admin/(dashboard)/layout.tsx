import { Sidebar } from "@/components/admin/Sidebar";
import { AdminHeader } from "@/components/admin/AdminHeader";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-shironeri">
      <Sidebar />
      <div className="ml-56">
        <AdminHeader />
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}
