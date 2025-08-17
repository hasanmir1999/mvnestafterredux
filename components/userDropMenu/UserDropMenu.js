import { LuLayoutDashboard } from "react-icons/lu";



export default function UserDropMenu() {
  return (
    <>
      <div className="admin-icon rounded-full w-8 h-8 bg-gray-600 flex justify-center items-center border-[1px] border-gray-400">
        <LuUserRoundCog className="text-xl text-gray-400" />
      </div>
      <div className="admin-name flex flex-col">
        <p className="username text-gray-400 sm:text-sm text-xs">hasanmir</p>
        <p className="role text-gray-400 text-[10px]">admin</p>
      </div>
      <IoIosArrowDown
        onClick={() => setDropState(!dropState)}
        className={`text-orange-400 text-xl cursor-pointer transition-all duration-300 ${
          dropState && "rotate-180"
        }`}
      />
      <div
        className={`drop-menu absolute bg-gray-700 rounded-md p-1 top-[45px] w-full left-0 transition-all duration-300 h-0 opacity-0 pointer-events-none ${
          dropState && "sm:h-[68px] h-[63px] opacity-100 !pointer-events-auto"
        } `}
      >
        <ul className="text-sm text-gray-400 flex flex-col gap-1">
          <li className="p-1 rounded-md transition-all duration-300 hover:bg-orange-400 hover:text-gray-100">
            <Link
              className="flex items-center justify-between"
              href={"/adminpanel"}
            >
              <p className="text-xs sm:text-sm">dashboard</p>
              <LuLayoutDashboard className="text-lg sm:text-xl" />
            </Link>
          </li>
          <li className="p-1 rounded-md transition-all duration-300 hover:bg-orange-400 hover:text-gray-100">
            <Link className="flex items-center justify-between" href={"/"}>
              <p className="text-xs sm:text-sm">sign out</p>
              <MdOutlineLogout className="text-lg sm:text-xl" />
            </Link>
          </li>
        </ul>
      </div>
    </>
  );
}
