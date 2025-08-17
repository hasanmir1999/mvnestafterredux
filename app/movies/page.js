import MoviesPageCard from "@/components/moviesPageCard/MoviesPageCard";
import { TbTriangleFilled } from "react-icons/tb";

export const metadata = {
  title:  "Movies",
};



export default function MoviesPage() {
  return (
    <>
      <div className="bg-gray-950 pt-14 sm:pt-28 pb-28">
        <div className="container-cus mx-auto lg:w-[992px] xl:w-[1200px] 2xl:w-[1400px]">
          <div className="row flex flex-wrap">
            <div className="col w-full md:w-4/5 order-2 md:order-0">
              <div className="movies-list px-5 relative">
                <TbTriangleFilled className="absolute text-orange-400 text-2xl left-5 top-[2px] rotate-90" />
                <h1 className="text-white text-lg sm:text-xl font-bold ml-8">
                  Movies list
                </h1>
                <div className="movies-container row flex flex-wrap py-5">
                  <div className="col w-full sm:w-1/2 lg:w-1/3 xl:w-1/4 p-2">
                    <MoviesPageCard />
                  </div>
                  <div className="col w-full sm:w-1/2 lg:w-1/3 xl:w-1/4 p-2">
                    <MoviesPageCard />
                  </div>
                  <div className="col w-full sm:w-1/2 lg:w-1/3 xl:w-1/4 p-2">
                    <MoviesPageCard />
                  </div>
                  <div className="col w-full sm:w-1/2 lg:w-1/3 xl:w-1/4 p-2">
                    <MoviesPageCard />
                  </div>
                  <div className="col w-full sm:w-1/2 lg:w-1/3 xl:w-1/4 p-2">
                    <MoviesPageCard />
                  </div>
                  <div className="col w-full sm:w-1/2 lg:w-1/3 xl:w-1/4 p-2">
                    <MoviesPageCard />
                  </div>
                </div>
              </div>
            </div>
            <div className="col w-full md:w-1/5 order-1 md:order-0 relative">
              <div className="filter-container md:border mb-10 border-gray-400 rounded-md p-5 sticky top-28">
                <h5 className="text-gray-300">Filter by movie`s genre :</h5>
                <select className="text-gray-300 w-full mt-10 tracking-widest border border-orange-400 p-2 rounded-md">
                    <option value="all">All</option>
                    <option value="drama">Drama</option>
                    <option value="comedy">Comedy</option>
                    <option value="action">Action</option>
                    <option value="animation">Animation</option>
                    <option value="sports">Sports</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
