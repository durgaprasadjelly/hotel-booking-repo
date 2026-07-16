import React from "react";
import Title from "./Title";
import { assets, exclusiveOffers } from "../assets/assets";

const ExclusiveOffers = () => {
  return (
    <div className="flex flex-col items-center px-6 md:px-16 lg:px-24 xl:px-32 pt-20 pb-30">
      <div className="flex flex-col md:flex-row items-center justify-between w-full">
        <Title
          align="left"
          title="Exclusive Offers"
          subTitle="Take advantage of our limited-time offers and special packages to enhance your stay and create unforgettable memories."
        />

        <button className="group flex items-center gap-2 font-medium cursor-pointer max-md:mt-12">
          View All Offers
          <img
            src={assets.arrowIcon}
            alt="arrow-icon"
            className="group-hover:translate-x-1 transition-all"
          />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-12">
        {exclusiveOffers.map((item, index) => (
          <div
            key={item._id}
            className="group relative flex flex-col items-start justify-between gap-1 pt-8 md:pt-10 px-4 rounded-xl text-white bg-no-repeat bg-cover bg-center h-60"
            style={{ backgroundImage: `url(${item.image})` }}
          >
            <p className="px-3 py-1 absolute top-4 left-4 text-[11px] bg-white text-gray-800 font-medium rounded-full">
              {item.priceOff}% OFF
            </p>

            <div>
              <p className="text-xl font-medium font-playfair">{item.title}</p>

              <p
                className={`text-sm mt-1 overflow-hidden ${
                  index === 2 ? "line-clamp-2" : "line-clamp-1"
                }`}
              >
                {item.description}
              </p>

              <p className="text-xs text-white/70 mt-2">
                Expires {item.expiryDate}
              </p>
            </div>

            <button className="flex items-center gap-2 text-sm font-medium cursor-pointer mt-3 mb-3">
              View Offers
              <img
                className="w-4 invert group-hover:translate-x-1 transition-all"
                src={assets.arrowIcon}
                alt="arrow-icon"
              />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExclusiveOffers;
