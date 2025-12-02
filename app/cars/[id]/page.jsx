'use client';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import cars from '@/public/data/cars.json';

export default function CarDetail() {
  const { id } = useParams();
  const car = cars.find((p) => p.id === Number(id));

  if (!car) {
    return <div>Voiture introuvable pour l’ID : {id}</div>;
  }

  return (
  <div className='flex justify-between mb-20 px-20 py-20 '>
    
      <div className="flex flex-col w-full h-full mb-3 ">
         
          <h2 className="font-bold text-3xl">{car.brand}</h2>
          <div className='flex'>
              <p className="fletext-xl text-[30px] font-bold text-indigo-700 mr-1">${car.pricePerDay}</p>
              <p className="text-sm text-[20px] text-gray-600 mt-2"> / day</p>
          </div>
          <div className='w-130 h-auto object-cover 
          '>
          <img
          className="w-full h-full rounded-lg "
          src={car.image}
          alt={`Image de ${car.brand} ${car.model}`}
        />
        </div>
        <div className='flex gap-3 mb-10 ml-5'>
          <Image
          src="/imgDetailCar/img1.svg"
          width={50}
          height={50}
          alt="car 1"
          className="w-30 "
          
          />
          <Image
          src="/imgDetailCar/img2.svg"
          width={50}
          height={50}
          alt="car 2"
          className="w-30"
          
          />
          <Image
          src="/imgDetailCar/img3.svg"
          width={50}
          height={50}
          alt="car 3"
          className="w-30"
          
          />
      
        </div>
        
        
      </div>
      <div className='w-full h-full  '>
             
            <h2 className="font-bold text-xl mb-10">Technical Specification</h2>
        
         
            <div className="flex text-sm text-gray-600 mb-25 gap-35 px-7">
              <span className="flex flex-col gap-2">
                <img src="/transm.svg" alt="Transmission" className="w-6 h-6" />
                <p className='font-bold'>Gear Box</p>
                <p>{car.gearbox}</p>
              </span>
              <span className="flex flex-col gap-2">
                <img src="/fuel.svg" alt="Carburant" className="w-6 h-6" />
                <p className='font-bold'>Fuel</p>
                <p>{car.fuel}</p>
              </span>
              <span className="flex flex-col gap-2">
                <img src="/doors.svg" alt="Portes" className="w-6 h-6" />
                <p className='font-bold'>Doors</p>
                <p>{car.doors}</p>
              </span>
            </div>
            <div className="flex text-sm text-gray-600 mb-4 gap-35 px-7">
              <span className="flex flex-col gap-2">
                <img src="/transm.svg" alt="Transmission" className="w-6 h-6" />
                <p className='font-bold'>Air conditioner</p>
                <p>{car.airConditioner}</p>
              </span>
              <span className="flex flex-col gap-2">
                <img src="/seats.svg" alt="Places" className="w-6 h-6" />
                <p className='font-bold'>seats</p>
                <p>{car.seats}</p>
              </span>
              <span className="flex flex-col gap-2">
                <img src="/distances.svg" alt="Distances" className="w-6 h-6" />
                <p className='font-bold'>Distance</p>
               <p> {car.distanceIncluded}</p>
              </span>
             
            </div>
            <button className='bg-indigo-700 text-white px-6 py-3 rounded-lg mt-10 hover:bg-red-600 font-bold w-63 mt-18'>
                Rent a car
              </button>
      </div>
      
   
  </div>
  );
}