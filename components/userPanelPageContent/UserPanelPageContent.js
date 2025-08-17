'use client'

import PanelInfoCard from "@/components/panelInfoCard/PanelInfoCard";
import { TbTriangleFilled } from "react-icons/tb";
import { BiMoviePlay } from "react-icons/bi";
import { FaRegHeart } from "react-icons/fa";
import PanelOverViewInfo from "@/components/panelOverViewInfo/PanelOverViewInfo";
import SubInfo from "@/components/subInfo/SubInfo";
import PanelOverViewInfoLoad from "../panelOverViewInfoLoad/PanelOverViewInfoLoad";
import { useEffect, useState } from "react";
import { fetchWithToken } from "@/utils/fetchWithToken";

export default function UserPanelPageContent() {
  //   const [info, setInfo] = useState(null);
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      //   const data = await fetchWithToken(
      //     "https://movienest.liara.run/api/user/dashboard/overview"
      //   );
      const profileData = await fetchWithToken(
        "https://movienest.liara.run/api/user/me"
      );
      setProfile(profileData);
      //   setInfo(data);
    };

    loadData();
  }, []);

  return (
    <>
      <div className="col grow-1 sm:pl-20 sm:pr-14">
        <div className="over-view bg-black sm:mb-10 w-full min-h-svh sm:min-h-auto sm:rounded-md sm:border border-gray-400 mt-14 sm:mt-28 p-5 relative">
          <TbTriangleFilled className="absolute text-orange-400 text-2xl -left-3 top-[22px] rotate-90" />
          <h1 className="text-white text-lg sm:text-xl font-bold">Over view</h1>
          {profile ? (
            <PanelOverViewInfo
              username={profile.username}
              email={profile.email}
              role={profile.role}
            />
          ) : (
            <PanelOverViewInfoLoad />
          )}
          <SubInfo />
          <div className="row flex flex-wrap mt-5">
            <div className="col w-full sm:w-1/2 p-2">
              <PanelInfoCard
                icon={<BiMoviePlay />}
                title={"My moveis"}
                count={1000}
                link={"/userpanel/mymovies"}
              />
            </div>
            <div className="col w-full sm:w-1/2 p-2">
              <PanelInfoCard
                icon={<FaRegHeart />}
                title={"Wishlist items"}
                count={1000}
                link={"/userpanel/wishlist"}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
