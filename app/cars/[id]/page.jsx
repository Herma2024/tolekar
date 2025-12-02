'use client';

import { useParams } from 'next/navigation';
import cars from '@/public/data/cars.json';

export default function CarDetail() {
  const { id } = useParams();
  const car = cars.find((p) => p.id === Number(id));

  if (!car) {
    return <div>Voiture introuvable pour l’ID : {id}</div>;
  }

  return (
    <section className='flex justify-center p-6 m-6'>
    <li className="flex flex-col rounded-2xl p-5 bg-neutral w-full sm:w-[68%] lg:w-[50%]">
      <div className="h-40 mb-4">
        <img
          className="w-full h-full object-cover rounded-lg"
          src={car.image}
          alt={`Image de ${car.brand} ${car.model}`}
        />
      </div>
      <div className="flex justify-between items-center mb-4">
        <div className="flex flex-col">
          <h2 className="font-bold text-xl">{car.brand}</h2>
          <p className="text-sm text-gray-600">{car.model}</p>
        </div>
        <div className="flex flex-col text-right">
          <p className="text-xl font-bold text-indigo-700">${car.pricePerDay}</p>
          <p className="text-sm text-gray-600">per day</p>
        </div>
      </div>
      <div className="flex justify-between text-sm text-gray-600 mb-4">
        <span className="flex items-center gap-2">
          <img src="/transm.svg" alt="Transmission" className="w-4 h-4" />
          Automat
        </span>
        <span className="flex items-center gap-2">
          <img src="/fuel.svg" alt="Carburant" className="w-4 h-4" />
          Essence
        </span>
        <span className="flex items-center gap-2">
          <img src="/air_cond.svg" alt="Climatisation" className="w-4 h-4" />
          Air cond
        </span>
      </div>
      
    </li>
    </section>
  );
}