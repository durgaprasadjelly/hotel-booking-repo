import React from "react";
import { Link } from "react-router-dom";
import { assets } from "../assets/assets";

const HotelCard = ({ room, index }) => {
  return (
    <Link
      to={"/rooms/" + room._id}
      onClick={() => scrollTo(0, 0)}
      className="relative w-full sm:w-[48%] lg:w-[23%]"
    >
      <img
        src={room.images[0]}
        alt=""
        className="w-full rounded-xl overflow-hidden bg-white text-gray-500/90 shadow-[0px_4px_4px_rgba(0,0,0,0.05)]"
      />

      {index % 2 === 0 && (
        <p className="px-3 py-1 absolute top-3 left-3 text-xs bg-white text-gray-800 font-medium rounded-full">
          Best Seller
        </p>
      )}

      <div className="p-4 pt-5">
        <div className="flex items-center justify-between">
          <p className="font-playfair text-lg font-medium text-gray-800">
            {room.hotel.name}
          </p>
          <div className="flex items-center gap-1 text-sm">
            <img
              src={assets.starIconFilled}
              alt="star-icon"
              className="w-4 h-4"
            />{" "}
            4.5
          </div>
        </div>

        <div className="flex items-center gap-1 text-xs text-gray-500">
          <img
            src={assets.locationIcon}
            alt="location-icon"
            className="w-3 h-3"
          />
          <span className="truncate whitespace-nowrap">
            {room.hotel.address}
          </span>
        </div>

        <div className="flex items-center justify-between mt-4">
          <span className="text-lg text-gray-700">${room.pricePerNight}</span>

          <button className="px-3 py-1.5 text-xs font-medium text-gray-500 border border-gray-300 rounded hover:bg-gray-50 transition-all cursor-pointer">
            Book Now
          </button>
        </div>
      </div>
    </Link>
  );
};

export default HotelCard;
