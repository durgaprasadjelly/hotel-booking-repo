import React from "react";
import { assets, cities } from "../assets/assets";

const HotelReg = () => {
  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center bg-black/70">
      <form className="flex bg-white rounded-xl max-w-3xl w-full max-md:mx-2 overflow-hidden">
        <img
          src={assets.regImage}
          alt="reg-image"
          className="w-1/2 hidden md:block object-cover"
        />

        <div className="relative flex flex-col items-center md:w-1/2 p-6 md:p-8">
          <img
            src={assets.closeIcon}
            alt="close-icon"
            className="absolute top-3 right-3 h-3.5 w-3.5 cursor-pointer"
          />

          <p className="text-xl font-semibold mt-4">Register Your Hotel</p>

          {/* Hotel Name */}
          <div className="w-full mt-3">
            <label htmlFor="name" className="font-medium text-gray-500 text-sm">
              Hotel Name
            </label>

            <input
              id="name"
              type="text"
              placeholder="Type Here"
              className="border border-gray-200 rounded w-full px-3 py-2 mt-1 outline-indigo-500 font-light text-sm"
              required
            />
          </div>

          {/* Phone */}
          <div className="w-full mt-3">
            <label
              htmlFor="contact"
              className="font-medium text-gray-500 text-sm"
            >
              Phone
            </label>

            <input
              id="contact"
              type="text"
              placeholder="Type Here"
              className="border border-gray-200 rounded w-full px-3 py-2 mt-1 outline-indigo-500 font-light text-sm"
              required
            />
          </div>

          {/* Address */}
          <div className="w-full mt-3">
            <label
              htmlFor="address"
              className="font-medium text-gray-500 text-sm"
            >
              Address
            </label>

            <input
              id="address"
              type="text"
              placeholder="Type Here"
              className="border border-gray-200 rounded w-full px-3 py-2 mt-1 outline-indigo-500 font-light text-sm"
              required
            />
          </div>

          {/* Select City Drop Down */}
          <div className="w-full mt-3 max-w-52 mr-auto">
            <label htmlFor="city" className="font-medium text-gray-500 text-sm">
              City
            </label>

            <select
              id="city"
              className="border border-gray-200 rounded w-full px-3 py-2 mt-1 outline-indigo-500 font-light text-sm"
              required
            >
              <option value="">Select City</option>
              {cities.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>

          <button className="bg-indigo-500 hover:bg-indigo-600 transition-all text-white mr-auto px-5 py-2 rounded cursor-pointer mt-5 text-sm">
            Register
          </button>
        </div>
      </form>
    </div>
  );
};

export default HotelReg;
