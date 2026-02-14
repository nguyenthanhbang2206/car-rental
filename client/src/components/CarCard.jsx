import React from "react";
import { assets } from "../assets/assets";
import {useNavigate} from 'react-router-dom'

const CarCard = ({ car }) => {
  const currency = import.meta.env.VITE_CURRENCY;
  const navigate = useNavigate()
  return (
    <div onClick={()=>{navigate(`car-details/${car._id}`); scrollTo(0,0)}} className="group rounded-xl overflow-hidden shadow-lg hover:-translate-y-1 transition-all duration-500 cursor-pointer">
      <div className="relative h-48 overflow-hidden">
        <img
          src={car.image}
          alt="car image"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {car.isAvailable && (
          <p className="absolute top-3 left-3 bg-primary/90 text-white text-xs px-2.5 py-1 rounded-full">
            {" "}
            Available now
          </p>
        )}
        <div className="absolute bottom-3 right-3 bg-black/80 backdrop-blur-sm text-white px-3 py-2 rounded-lg">
          <span className="font-semibold">
            {car.pricePerDay} {currency}
          </span>
          <span className="text-sm text-white/80">/day</span>
        </div>
      </div>

      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="text-lg font-medium">
              {car.brand} {car.mode}
            </h3>
            <p>
              {car.category} {car.year}
            </p>
          </div>
        </div>

        <div className="mt-4 grid-cols-2 grid gap-y-2 text-gray-600">
          <div className="flex items-center text-sm">
            <img src={assets.users_icon} className="h-3 mr-2" alt="" />
            <span>{car.seating_capacity} Seats</span>
          </div>
          <div className="flex items-center text-sm">
            <img src={assets.fuel_icon} className="h-3 mr-2" alt="" />
            <span>{car.fuel_type} </span>
          </div>
          <div className="flex items-center text-sm">
            <img src={assets.carIcon} className="h-3 mr-2" alt="" />
            <span>{car.transmission} </span>
          </div>
          <div className="flex items-center text-sm">
            <img src={assets.location_icon} className="h-3 mr-2" alt="" />
            <span>{car.location} </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarCard;
