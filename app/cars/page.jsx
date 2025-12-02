'use client'
import React, { useEffect, useState } from 'react'
import CarCard from './card/carCard'
import carsData from '@/public/data/cars.json'
import CarItem from './carItem'
import BannerLogo from '../components/home/banner/BannerLogoCar';

function CardCar() {
  const [cars, setCars] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const sous_menu = [
{
  name:'Sedan',
  icon:'/ico/sedan-ico.svg'
},
{
  name:'Cabriolet',
  icon:'/ico/cabrilot-ico.svg'
},
{
  name:'Pickup',
  icon:'/ico/pickup-ico.svg'
},
{
  name:'SUV',
  icon:'/ico/SUV-ico.svg'
},
{
  name:'Minivan',
  icon:'/ico/minivan-ico.svg'
}

  ]

  useEffect(() => {
    let mounted = true

    const fetchCars = async () => {
      try {
        await new Promise((res) => setTimeout(res, 700)) // Simule un délai
        if (mounted) setCars(carsData)
      } catch (e) {
        if (mounted) setError('Erreur lors du chargement des voitures.')
      } finally {
        if (mounted) setLoading(false)
      }
    }

    fetchCars()
    return () => (mounted = false)
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center p-6">
        <span className="text-gray-600">Chargement des voitures…</span>
      </div>
    )
  }

  if (error) {
    return (
      <div className="p-6">
        <p className="text-red-600">{error}</p>
      </div>
    )
  }

  return (
    <>
    <section className="p-6 ml-5 mr-5 ">

      <div className=" mb-6">
        <h1 className="font-bold text-[20px] sm:text-3xl text-center">
          Select a vehicle group
        </h1>
        
      </div>
      <div className="flex items-center justify-center mb-10">
        <button className='bg-gradient-to-r from-violet-800 to-indigo-700 text-white py-2 px-4 rounded-full hover:bg-indigo-700 transition mr-4 w-32 text-center'>
          All vehicles
        </button>
        {sous_menu.map((item, index) => (
          <CarItem key={index} name={item.name} Icon={item.icon} />
        ))}
      </div>



      <ul className="flex flex-wrap gap-6 justify-center">
        {cars.map((car) => (
          <CarCard key={car.id} car={car} />
        ))}
      </ul>
      
    </section>
    <BannerLogo />
    </>
  )
}

export default CardCar