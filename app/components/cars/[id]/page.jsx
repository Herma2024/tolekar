'use client';

import { useParams } from 'next/navigation';


export default function CarDetail() {
  const { id } = useParams();
  const detail = carDetail.find((p) => p.id === id);

  if (!cars) {
    return <div>Voiture introuvable pour l’ID : {id}</div>;
  }

  return (
    <li className="flex flex-col rounded-2xl p-5 bg-neutral w-full sm:w-[48%] lg:w-[30%]">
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
      <button className="bg-gradient-to-r from-violet-600 to-indigo-700 text-white font-bold py-2 rounded-xl w-full  transition-colors hover:bg-red-500 cursor-pointer">
        View Details
      </button>
    </li>
  );
}

