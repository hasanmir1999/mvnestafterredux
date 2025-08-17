import AdminPanelHeader from "@/components/adminPanelHeader/AdminPanelHeader";
import AdminPanelVerticalMenu from "@/components/adminPanelVerticalMenu/AdminPanelVerticalMenu";
import { cookies } from "next/headers";

export const metadata = {
  title: "Dashboard",
};

export default async function DashboardLayout({ children }) {
  const token = cookies().get("token")?.value;

  const res = await fetch("https://movienest.liara.run/api/admin/get_me", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    cache: "no-store",
  });
  const data = await res.json();
  const { username, role } = data;

  return (
    <>
      <div className="bg-gray-800 min-h-svh">
        <AdminPanelHeader username={username} role={role} />
        <div className="section">
          <div className="row flex">
            <AdminPanelVerticalMenu />
            {children}
          </div>
        </div>
      </div>
    </>
  );
}
