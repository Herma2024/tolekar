import Image from "next/image";

const HeroFooter = () => {
  return (
    
        <section className="max-w-6xl mx-auto flex relative bg-gradient-to-r from-violet-600 to-indigo-700 text-white rounded-3xl  p-6 mb-20 mt-20 overflow-hidden">
              
          <div className="absolute -left-20 -bottom-16 h-72 bg-violet-800 opacity-30 rounded-full filter blur-3xl z-5"></div>

         
          <div className="absolute inset-0 left-1/5 top-2/4 transform -translate-x-1/2 -translate-y-2/3 z-10 pointer-events-none hidden md:block">
                     <Image 
                        src="/banner-pneu.svg"
                        alt="pneu banner "
                        height={100}
                        width={200}
            
                        className="w-full h-full object-contain "
                      />
          </div>
   
                  
                   
          <div className="md:w-2/3 z-20 relative mt-20 px-5 py-5">
            <h1 className="text-3xl md:text-4xl font-extrabold leading-tight">Enjoy every mile with <br />adorable companionship.</h1>
            <p className="mt-3 text-slate-100 max-w-lg">Amet cras hac orci lacus. Faucibus ipsum arcu lectus nibh sapien <br />bibendum ullamcorper in. Diam tincidunt tincidunt erat.</p>
            <div className="relative w-100 max-w-md mt-10 ">
                <input
                    type="text"
                    placeholder="city"
                    className="w-full text-black/80 bg-white rounded-2xl border border-gray-300 py-3 pl-4 pr-14 focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
                <button
                    className="absolute w-25 right-2 top-1/2 -translate-y-1/2 bg-orange-500 text-white px-3 py-1.5 rounded-xl hover:bg-blue-700 transition-all active:scale-95"
                >
                 Search
                 </button>
            </div>
          </div>

          <aside className="w-full md:w-[330px] md:h-[380px] mt-6 md:mt-0 md:pl-6 z-20 relative flex items-center">
            
          <div className="absolute inset-0 z-0 pointer-events-none">
            <Image
                        src="/car.svg"
                        alt="car banner"
                        height={200}
                        width={200}
                        className="absolute top-0 left-0 w-full h-full object-contain opacity-20"
                      />
            
          </div>
              
             </aside>
          
        </section>
     
     

    
  );
};

export default HeroFooter;
