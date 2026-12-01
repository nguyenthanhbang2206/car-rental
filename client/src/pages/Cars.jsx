import React, { useContext, useEffect, useState } from "react";
import Title from "../components/Title";
import { assets, dummyCarData } from "../assets/assets";
import CarCard from "../components/CarCard";
import { useSearchParams } from "react-router-dom";
import axios from "axios";
import { AppContext } from "../context/AppContext";
import { toast } from "react-toastify";

const Cars = () => {
  const [input, setInput] = useState("");
  const [searchParams] = useSearchParams();

  const pickupLocation = searchParams.get("pickupLocation");
  const pickupDate = searchParams.get("pickupDate");
  const returnDate = searchParams.get("returnDate");

  const isSearch = pickupDate && pickupLocation && returnDate;
  const { backendUrl, cars } = useContext(AppContext);

  const [filterCars, setFilterCars] = useState([]);

  const applyFilter = () => {
    if (input === "") {
      setFilterCars(cars);
      return null;
    }
    const res = cars.slice().filter((car) => {
      return (
        car.brand.toLowerCase().includes(input.toLowerCase()) ||
        car.model.toLowerCase().includes(input.toLowerCase()) ||
        car.category.toLowerCase().includes(input.toLowerCase()) ||
        car.transmission.toLowerCase().includes(input.toLowerCase())
      );
    });
    setFilterCars(res)
  };
  const searchCars = async () => {
    try {
      const { data } = await axios.post(
        backendUrl + "/api/bookings/check-availability",
        { location: pickupLocation, pickupDate, returnDate },
      );
      if (data.success) {
        setFilterCars(data.availableCars);
        if (data.availableCars.length === 0) {
          toast("No cars available");
        }
        return null;
      }
    } catch (error) {
      toast.error(error.message);
    }
  };
  useEffect(() => {
    isSearch && searchCars();
  }, []);

  useEffect(() => {
    cars.length > 0 && !isSearch && applyFilter();
  }, [input, cars]);
  return (
    <div>
      <div className="flex flex-col items-center py-20 bg-light max-md:px-5">
        <Title
          title={"Available Cars"}
          subTitle={
            "Browser our selection of premium vehicles available for your next adventure"
          }
        ></Title>
        <div className="flex items-center bg-white px-3 mt-6 max-w-140 w-full h-12 rounded-full shadow">
          <img src={assets.search_icon} className="w-4.5 h-4.5 mr-2" alt="" />
          <input
            onChange={(e) => setInput(e.target.value)}
            value={input}
            type="text"
            placeholder="Search by model, make, or features"
            className="w-full h-full outline-none text-gray-500"
          />
          <img src={assets.filter_icon} className="w-4.5 h-4.5 mr-2" alt="" />
        </div>
      </div>

      <div className="px-6 md:px-16 lg:px-24 xl:px-32 mt-10">
        <p className="text-gray-500 xl:px-20 max-w-7xl mx-auto">
          Showing {filterCars.length} cars
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-3 xl:px-20 max-w-7xl mx-auto">
          {filterCars.map((car, index) => (
            <div key={index}>
              <CarCard car={car}></CarCard>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Cars;
