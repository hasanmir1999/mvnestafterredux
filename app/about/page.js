import Image from "next/image";

export const metadata = {
  title: "About us",
};

export default function AboutUs() {
  return (
    <>
      <div className="relative h-svh bg-fixed bg-no-repeat bg-center bg-cover bg-[url('/assets/subimg.jpg')] before:content-[''] before:absolute before:inset-0 before:bg-gray-900/60 before:backdrop-blur-sm before:z-0 pt-60">
        <div className="container relative z-10 mx-auto lg:w-[992px] xl:w-[1200px] 2xl:w-[1400px]">
          <div className="movie-main-content p-5 bg-gray-900 rounded-md border border-orange-400 z-20 relative pb-10">
            <h1 className="text-white text-3xl font-bold text-center my-5">
              About us
            </h1>
            <div className="img-container relative w-[300px] h-[200px] sm:w-[500px] sm:h-[300px] mx-auto">
              <Image
                fill
                className="object-cover w-full h-full"
                src={"/assets/miro4.png"}
                alt="about"
              />
            </div>
            <div className="desc-about-us w-[80%] mx-auto text-gray-300 text-center">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl text-white mb-10">
                Watch movie anytime, everywhere.
              </h2>
              <p className="text-sm sm:text-base">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Veritatis, accusamus esse libero similique neque laudantium
                nostrum ratione sunt nihil error, illo at est facere nemo
                possimus voluptatem provident amet quaerat. Lorem ipsum dolor
                sit amet consectetur adipisicing elit. Veritatis, accusamus esse
                libero similique neque laudantium nostrum ratione sunt nihil
                error, illo at est facere nemo possimus voluptatem provident
                amet quaerat. Lorem ipsum dolor sit amet consectetur adipisicing
                elit. Veritatis, accusamus esse libero similique neque
                laudantium nostrum ratione sunt nihil error, illo at est facere
                nemo possimus voluptatem provident amet quaerat. Lorem ipsum
                dolor sit amet consectetur adipisicing elit. Veritatis,
                accusamus esse libero similique neque laudantium nostrum ratione
                sunt nihil error, illo at est facere nemo possimus voluptatem
                provident amet quaerat.
              </p>
            </div>
          </div>
        </div>
        <div className="pointer-events-none absolute bottom-0 left-0 w-full h-20 z-0 bg-gradient-to-t from-black to-transparent" />
      </div>
      <div className="bg-black h-[400px] py-96"></div>
    </>
  );
}
