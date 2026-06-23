import { SiteHeader } from "@/components/SiteHeader";
import { AdminDashboard } from "@/components/admin/AdminDashboard";

export default function AdminPage() {
  return (
    <div className="min-h-dvh">
      <SiteHeader active="admin" />
      <main className="mx-auto max-w-6xl px-5 py-8">
        <AdminDashboard />
      </main>
    </div>
  );
}
