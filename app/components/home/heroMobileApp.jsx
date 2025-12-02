"use client";
import Image from "next/image";
export default function HeroAppMobile() {
  return (
    <section className="w-full flex items-center justify-center py-20 bg-white">
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-10 px-4 sm:px-6 lg:px-8">
       
        <div className="flex flex-col justify-center text-center md:text-left">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 leading-tight">
            Download <br className="hidden sm:block" /> mobile app
          </h2>
          <p className="text-gray-600 mb-8 leading-relaxed max-w-md mx-auto md:mx-0">
            Imperdiet ut tristique vulputate nunc. Ut nec orci vel auctor
            cursus turpis nibh placerat massa. Fermentum lacus et tincidunt
            aliquet. Cras hendrerit enim condimentum. Condimentum pretium risus
            bibendum urna.
          </p>
        
          <div className="flex items-center justify-center md:justify-start gap-4 flex-wrap">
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
       
        <div className="relative flex items-center justify-center mt-10 md:mt-0 w-[200px] h-[400px]">
         
          
          <div className="relative w-[220px] sm:w-[260px] md:w-[300px] lg:w-[340px] h-auto">
           
          
            <Image
              src="/phone-iphone.svg"
              width={10}
              height={10}
              alt="Phone 1"
              className="absolute top-0 left-0 z-20 w-full drop-shadow-xl w-[200px] h-[400px] "
            />
            
            <Image
              src="/phone-iphone.svg"
              width={10}
              height={10}
              alt="Phone 2"
              className="absolute top-8 left-8 sm:top-10 sm:left-10 md:top-12 
              md:left-12 z-10 w-full drop-shadow-xl w-[200px] h-[400px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
