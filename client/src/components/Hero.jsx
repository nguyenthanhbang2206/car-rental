import React, { useContext, useState } from "react";
import { assets, cityList } from "../assets/assets";
import { AppContext } from "../context/AppContext";
import { toast } from "react-toastify";

const Hero = () => {
  const [pickupLocation, setPickupLocation] = useState("");
  const {pickupDate,
    setPickupDate,
    returnDate,
    setReturnDate,navigate} = useContext(AppContext)
  const handleSearch = async(e)=>{
    e.preventDefault()
    try {
      navigate(`/cars?pickupLocation=${pickupLocation}&pickupDate=${pickupDate}&returnDate=${returnDate}`)
      
    } catch (error) {
      toast.error(error.message)
    }
  }

  return (
    <div className="h-screen flex flex-col items-center bg-light text-center gap-14 justify-center">
      <h1 className="text-3xl md:text-5xl font-semibold">
        Luxury cars on rent
      </h1>
      <form
      onSubmit={handleSearch}
        className="flex flex-col md:flex-row items-start md:items-center justify-between p-6 rounded-lg md:rounded-full w-full max-w-80 md:max-w-200 bg-white shadow-[0px_8px_20px_rgba(0,0,0,0.1)]"
        action=""
      >
        <div className="flex flex-col md:flex-row items-start md:items-center gap-10 md:ml-8">
          <div className="flex flex-col items-start gap-2">
            <select
              required
              onChange={(e) => setPickupLocation(e.target.value)}
            >
              <option value="">Chọn thành phố</option>
              {cityList.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
            <p className="px-1 text-sm text-gray-500">
              {" "}
              {pickupLocation ? pickupLocation : "Hãy chọn địa điểm"}
            </p>
          </div>

          <div className="flex flex-col items-start gap-2">
            <label htmlFor="pickup-date">Từ</label>
            <input
            onChange={(e)=>setPickupDate(e.target.value)}
            value={pickupDate}
              type="date"
              id="pickup-date"
              min={new Date().toISOString().split("T")[0]}
              className="text-sm text-gray-500"
              required
            />
          </div>
           <div className="flex flex-col items-start gap-2">
            <label htmlFor="return-date">Đến</label>
            <input
            onChange={(e)=>setReturnDate(e.target.value)}
            value={returnDate}
              type="date"
              id="return-date"
              className="text-sm text-gray-500"
              required
            />
          </div>
        </div>
          <button className="flex items-center justify-center gap-1 px-9 py-3 max-sm:mt-4 bg-primary hover:bg-primary-dull text-white rounded-full cursor-pointer">
            <img src={assets.search_icon} alt="search" className="brightness-300" />
          </button>
      </form>
      <img src={assets.main_car} alt="car" className="max-h-74" />
    </div>
  );
};

export default Hero;
