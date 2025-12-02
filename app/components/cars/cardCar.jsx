'use client'
import React, { useEffect, useState } from 'react'
import CarCard from './car'
import carsData from '@/public/data/cars.json'
import { ArrowRight } from 'lucide-react'

function CardCar() {
  const [cars, setCars] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [showAll, setShowAll] = useState(false)

  useEffect(() => {
    let mounted = true

    const fetchCars = async () => {
      try {
        await new Promise((res) => setTimeout(res, 700))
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

  const displayedCars = showAll ? cars : cars.slice(0, 6)

  return (
    <section className="p-6">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6">
        <h1 className="font-bold text-3xl sm:text-4xl text-center sm:text-left px-12">
          Choose the car that <br /> suits you
        </h1>

        <div
          className="flex items-center gap-2 mt-4 sm:mt-0 cursor-pointer px-4 py-2"
          onClick={() => setShowAll(!showAll)} // toggle
        >
          <p className="font-bold text-lg hover:underline">
            {showAll ? 'View less' : 'View all'} {/* texte dynamique */}
          </p>
          <ArrowRight className="w-6 h-6" />
        </div>
      </div>

      <ul className="flex flex-wrap gap-6 justify-center">
        {displayedCars.map((car) => (
          <CarCard key={car.id} car={car} />
        ))}
      </ul>
    </section>
  )
}

export default CardCar