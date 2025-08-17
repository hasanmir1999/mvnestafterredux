import { LuUserRound, LuUserRoundCog } from "react-icons/lu";

export default function PanelOverViewInfo({username , email , role}) {


  return (
    <>
      <div className="row flex flex-wrap mt-5 gap-3">
        <div className="col w-full sm:w-auto">
          <div className="icon-container sm:ml-2 w-[200px] h-[200px] bg-gray-800 rounded-md flex justify-center items-center">
            {role && (role == 'admin' ?<LuUserRoundCog className="text-5xl text-gray-400" />:<LuUserRound className="text-gray-400 text-5xl" />)}
          </div>
        </div>
        <div className="col">
          <div className="info">
            <ul className="flex flex-col gap-2">
              <li className="flex items-center gap-3">
                {username ?
                  <>
                    <p className="title text-gray-300 font-bold">username : </p>{" "}
                    <p className="text-gray-400">{username}</p>
                  </>:
                    <div className="h-4 w-40 bg-gray-600 rounded animate-pulse"></div>
                }
              </li>
              <li className="flex items-center gap-3">
                {email ?
                  <>
                    <p className="title text-gray-300 font-bold">email : </p>{" "}
                    <p className="text-gray-400">{email}</p>
                  </>:
                    <div className="h-4 w-48 my-2 bg-gray-600 rounded animate-pulse"></div>
                }
              </li>
              <li className="flex items-center gap-3">
                {role ?
                  <>
                    <p className="title text-gray-300 font-bold">role : </p>{" "}
                    <p className="text-gray-400">{role}</p>
                  </>:
                    <div className="h-4 w-32 bg-gray-600 rounded animate-pulse"></div>
                }
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
