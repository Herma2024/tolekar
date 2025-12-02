import Image from "next/image";

const HeroFooter = () => {
  return (
    
    <section className="max-w-6xl mx-auto  bg-gradient-to-r from-violet-600 to-indigo-700 rounded-3xl flex relative mb-20 mt-20">
      <div className="max-w-7xl mx-auto flex  flex-col p-20 bg-primary ">
        <div className="flex flex-col items-center">
          <h2 className="font-bold text-white text-3xl mb-10">
            Facts in Numbers
          </h2>
          <p className="text-center font-sm text-white">
            Amet cras hac orci lacus. Faucibus ipsum arcu lectus nibh sapien bibendum 
          </p>
          <p className="text-center font-sm text-white">
            ullamcorper in. Diam tincidunt tincidunt erat at semper fermentum
          </p>
        </div>
        <div className="banner-icon z-6 flex justify-between mt-10">
          <div className="box-icon bg-white w-1/5 rounded-xl flex gap-5 p-3 cursor-pointer">
            <div className="w-30 h-15 bg-orange-400 flex flex-1 items-center justify-center rounded-lg p-1.5">
            
              <Image
                src="/car-icon.svg"
                alt="icone de voture"
                height={40}
                width={40}
              />
            </div>
            <div className="flex flex-2 flex-col gap-2">
              <h3 className="font-bold text-xl">540+</h3>
              <p className="">Cars </p>
            </div>
          </div>
          <div className="box-icon bg-white w-1/5 rounded-xl flex gap-5 p-3 cursor-pointer">
            <div className="w-30 h-15 bg-orange-400 flex flex-1 items-center justify-center rounded-lg p-1.5">
              <Image
                src="/fav-icon.svg"
                alt="icone de favoris"
                height={40}
                width={40}
              />
            </div>
            <div className="flex flex-2 flex-col gap-2">
              <h3 className="font-bold text-xl">20k+</h3>
              <p className="">Customers </p>
            </div>
          </div>
          <div className="box-icon bg-white w-1/5 rounded-xl flex gap-5 p-3 cursor-pointer">
            <div className="w-30 h-15 bg-orange-400 flex flex-1 items-center justify-center rounded-lg p-1.5">
              <Image
                src="/calendar-icon.svg"
                alt="icone de calendrier"
                height={40}
                width={40}
              />
            </div>
            <div className="flex flex-2 flex-col gap-2">
              <h3 className="font-bold text-xl">25+</h3>
              <p className="">Years</p>
            </div>
          </div>
          <div className="box-icon bg-white w-1/5 rounded-xl flex gap-5 p-3 cursor-pointer">
            <div className="w-30 h-15 bg-orange-400 flex flex-1 items-center justify-center rounded-lg p-1.5">
              <Image
                src="/speed-icon.svg"
                alt="icone de vitesse"
                height={40}
                width={40}
              />
            </div>
            <div className="flex flex-2 flex-col gap-2">
              <h3 className="font-bold text-xl">20m+</h3>
              <p className="">Miles</p>
            </div>
          </div>
        </div>
      </div>
      <Image
        className="absolute flex opacity-35 justify-center items-center w-[60%] h-[80%] top-[20%] left-[21%] z-3"
        src="/img_banner.svg"
        alt="icone de voiture à droite"
        height={50}
        width={50}
      />
      <Image
        className="absolute flex  w-[55%] h-[80%] top-[25%] left-[-1%]  z-2 "
        src="/pneu-right.svg"
        alt="icone de pneu à droite"
        height={250}
        width={250}
        
      />
    </section>
    
  );
};

export default HeroFooter;
