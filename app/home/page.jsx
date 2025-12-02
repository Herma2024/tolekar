
import car from "@/app/assets/car-hero.png"
import bg from "@/app/assets/bg.png"
import HeroMain from "@/app/components/home/heroMain";
import CardCar from '@/app/components/cars/cardCar'


const Hero = () => {
  return (
    <>
          
      <main className="max-w-5xl mx-auto pb-12">
        <section className="relative bg-gradient-to-r from-violet-800 to-indigo-600 text-white rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-center overflow-hidden">
         
          <div className="absolute inset-0 z-0 pointer-events-none">
            <img src={bg.src} alt="bg" className="w-full h-full object-cover opacity-60" />
          </div>

   
          <div className="absolute -left-20 -bottom-16 w-72 h-72 bg-violet-800 opacity-30 rounded-full filter blur-3xl z-5"></div>

         
          <div className="absolute inset-0 left-2/4 top-2/3 transform -translate-x-1/2 -translate-y-2/3 z-10 pointer-events-none hidden md:block w-[520px] h-[410px]">
            <img src={car.src} alt="car-hero" className="w-full h-full object-contain" />
          </div>

         
          <div className="md:w-2/3 z-20 relative">
            <h1 className="text-3xl md:text-4xl font-extrabold leading-tight">Experience the road <br />like never before</h1>
            <p className="mt-3 text-slate-100 max-w-lg">Aliquam adipiscing velit semper morbi. Purus non eu cursus porttitor tristique et gravida. Quis nunc interdum gravida ullamcorper.</p>
            <button className="mt-5 w-44 bg-orange-500 text-white rounded-md py-2 font-semibold hover:bg-red-600">View all cars</button>
          </div>

          <aside className="w-full md:w-[330px] md:h-[380px] mt-6 md:mt-0 md:pl-6 z-20 relative flex items-center">
            <div className="bg-white text-slate-800 rounded-xl py-5 shadow-lg p-5 w-full max-w-[280px] ">
              <h3 className="text-lg font-semibold mb-3">Book your car</h3>
              <div className="space-y-2">
                <select className="w-full border rounded-md p-2">
                  <option>Car type</option>
                </select>
                <select className="w-full border rounded-md p-2">
                  <option>Place of rental</option>
                </select>
                <select className="w-full border rounded-md p-2">
                  <option>Place of return</option>
                </select>
               <div class="flex flex-col gap-1">
  <label class="text-gray-700 text-sm">Rental date</label>
  <div class="flex items-center justify-between border border-gray-300 rounded-md px-3 py-2 w-full relative">
    <input
      type="date"
      class="outline-none w-full bg-transparent text-gray-800"
    />
    </div>
</div>

          <div class="flex flex-col gap-1">
            <label class="text-gray-700 text-sm">Return date</label>
            <div class="flex items-center justify-between border border-gray-300 rounded-md px-3 py-2 w-full relative">
              <input
                type="date"
                class="outline-none w-full bg-transparent text-gray-800"
              />
            
            </div>
          </div>
                <button className="w-full bg-orange-500 text-white rounded-md py-2 font-semibold hover:bg-red-600">Book now</button>
              </div>
            </div>
          </aside>
          
        </section>
      <div className="text-sm box-icone border-box flex justify-center gap-30 mb-10 mt-15 ">
        <div className="icone flex flex-col gap-5 ">
          <div
            className="box-content flex
            flex-col justify-center items-center gap-5 text-center "
          >
            <img
              className="w-[50px]  h-[50px]"
              src="/location.svg"
              alt="icone de localisation"
            />
            <p className="font-semibold text-center text-2xl ">Availibity</p>
          </div>

          <p className="text-[13px] text-center text-wrap">
            Diam tincidunt tincidunt erat at semper fermentum. Id ultricies quis
          </p>
        </div>
        <div className="text-sm icone flex flex-col gap-5">
          <div
            className="box-content flex
        flex-col text-center justify-center items-center gap-5"
          >
            <img
              className="w-[50px] h-[50px]"
              src="/car-i.svg"
              alt="icone de comfort"
            />
            <p className="font-semibold text-center text-2xl ">Comfort</p>
          </div>
          <p className="text-[13px] text-center text-wrap">
          Gravida auctor fermentum morbi vulputate
 ac egestas orcietium convallis
          </p>
        </div>
        <div className="text-sm icone flex flex-col gap-5">
          <div
            className="box-content flex
        flex-col text-center justify-center items-center gap-5"
          >
            <img
              className="w-[50px] h-[50px]"
              src="/pocket.svg"
              alt="icone de portefeuil"
            />
            <p className="font-semibold text-center text-2xl">Saving</p>
          </div>
          <p className="text-[13px] text-center text-wrap">
            Pretium convallis id diam sed commodo vestibulum lobortis volutpat
          </p>
        </div>
      </div>
      <div className="flex justify-center items-start gap-15 mb-4 box-detail mt-30">
 
  <div className="box-picture w-1/2 ml-10">
    <img
      src="/img_home.png"
      alt="image flou de l'accueil"
      className="rounded-3xl w-full h-auto object-contain"
    />
  </div>

  <div className="box-list w-1/2 flex flex-col gap-10">
    <ul className="flex flex-col gap-6 mt-3">
      
      <li>
        <div className="flex flex-col gap-4  leading-relaxed text-sm">
          <div className="flex items-center gap-6">
           
           
            <span className="flex items-center justify-center text-lg font-semibold bg-indigo-600 rounded-full w-8 h-8 text-white shadow-sm">
              1
            </span>
            <h5 className="text-[13px] font-bold text-lg">Erat at semper</h5>
          </div>
          <p className="text-[12px] text-gray-600 text-sm">
            Non amet fermentum est in enim at sit ullamcorper. Sit elementum
            rhoncus nullam feugiat. Risus sem fermentum.
          </p>
        </div>
      </li>
     
      <li>
        <div className="flex flex-col gap-4 text-[10px] leading-relaxed text-sm">
          <div className="flex items-center gap-6">
            <span className="flex items-center justify-center text-lg font-semibold bg-indigo-600 rounded-full w-8 h-8 text-white shadow-sm">
              2
            </span>
            <h5 className="text-[13px] font-bold text-lg">Urna nec vivamus risus duis arcu</h5>
          </div>
          <p className="text-[12px] text-gray-600 text-sm">
            Aliquam adipiscing velit semper morbi. Purus non eu cursus porttitor
            tristique et gravida. Quis nunc interdum gravida ullamcorper.
          </p>
        </div>
      </li>
      
      <li>
        <div className="flex flex-col gap-4 text-[10px] leading-relaxed text-sm">
          <div className="flex items-center gap-6">
            <span className="flex items-center justify-center text-lg font-semibold bg-indigo-600 rounded-full w-8 h-8 text-white shadow-sm">
              3
            </span>
            <h5 className="text-[13px] font-bold text-lg">Lobortis euismod imperdiet tempus</h5>
          </div>
          <p className="text-[12px]  text-gray-600 text-sm">
            Viverra scelerisque mauris et nullam molestie. Augue adipiscing
            praesent nisl cras nunc luctus viverra nisi.
          </p>
        </div>
      </li>
 
      <li>
        <div className="flex flex-col gap-4 leading-relaxed text-sm">
          <div className="flex items-center gap-6">
            <span className="flex items-center justify-center text-lg font-semibold bg-indigo-600 rounded-full w-8 h-8 text-white shadow-sm">
              4
            </span>
            <h5 className="text-[13px] font-bold text-lg">Cras nulla aliquet nam eleifend amet et</h5>
          </div>
          <p className="text-[12px] text-gray-600 text-sm">
            Aliquam adipiscing velit semper morbi. Purus non eu cursus porttitor
            tristique et gravida. Quis nunc interdum gravida ullamcorper sed integer.
            Quisque eleifend tincidunt vulputate libero.
          </p>
        </div>
      </li>
    </ul>
  </div>
</div>
            
      </main>
       <CardCar />
        <HeroMain />
    </>
  );
};
export default Hero;