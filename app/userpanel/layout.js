import UserPanelHeader from "@/components/userPanelHeader/UserPanelHeader";
import UserPanelVerticalMenu from "@/components/userPanelVerticalMenu/UserPanelVerticalMenu";
import { cookies } from "next/headers";

export const metadata = {
  title: "Dashboard",
};

export default async function DashboardLayout({ children }) {
  const token = cookies().get("token")?.value;

  const res = await fetch("https://movienest.liara.run/api/user/me", {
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
        <UserPanelHeader username={username} role={role} />
        <div className="section">
          <div className="row flex">
            <UserPanelVerticalMenu />
            {children}
          </div>
        </div>
      </div>
    </>
  );
}
