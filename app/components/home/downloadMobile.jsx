import React from "react";
import Image from "next/image";

const HeroAppMobile = () => {
  return (
    <div className="flex flex-row justify-around mb-40">
      <div className="flex flex-col justify-center text-center md:text-left mt-20 px-20 ml-30">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 leading-tight">
            Download <br className="hidden sm:block" /> mobile app
          </h2>
          <p className="text-gray-600 mb-8 leading-relaxed max-w-md mx-auto md:mx-0">
            Imperdiet ut tristique vulputate nunc. Ut nec orci vel auctor
            cursus turpis nibh placerat massa. Fermentum lacus et tincidunt
            aliquet. Cras hendrerit enim condimentum. Condimentum pretium risus
            bibendum urna.
          </p>
        
          <div className="flex items-center  justify-center md:justify-start gap-4 flex-wrap">
            <Image
              src="/app-store.svg"
              width={150}
              height={50}
              alt="App Store"
              className="hover:scale-105 transition w-32 sm:w-36"
            />
            <Image
              src="/play-google.svg"
              width={150}
              height={50}
              alt="Google Play"
              className="hover:scale-105 transition w-32 sm:w-36"
            />
          </div>
        </div>
      <div className="right flex w-1/2 justify-center text-center mb-40">
      <div className="relative w-[220px] sm:w-[260px] md:w-[300px] lg:w-[340px] h-auto object-cover">
      
        <Image
          src="/phone-iphone.svg"
          alt="mobile app"
          height={200}
          width={200}
          className="absolute top-0 left-0 z-5 w-full drop-shadow-xl w-[200px] h-[450px]"
        />
        <Image
          src="/phone-iphone.svg"
          alt="mobile app"
          height={200}
          width={200}
           className="absolute top-4 left-2 sm:top-8 sm:left-[-140]  md:top-8 
              md:left-[-140] z-20 w-full drop-shadow-xl w-[200px] h-[450px]"
        />
       </div>
      </div>
    </div>
  );
};

export default HeroAppMobile;
