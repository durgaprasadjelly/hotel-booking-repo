import React from "react";
import Title from "./Title";
import { testimonials } from "../assets/assets";
import StarRating from "./StarRating";

const Testimonial = () => {
  return (
    <div className="flex flex-col items-center px-6 md:px-16 lg:px-24 bg-slate-50 pt-16 pb-20">
      <Title
        title="What Our Guests Say"
        subTitle="Discover why discerning travelers consistently choose QuickStay for their exclusive and luxurious accommodations around the world."
      />

      <div className="flex flex-wrap justify-center items-stretch gap-6 mt-16">
        {testimonials.map((testimonial) => (
          <div
            key={testimonial.id}
            className="bg-white p-5 rounded-xl shadow max-w-xs flex flex-col h-full"
          >
            {/* Profile */}
            <div className="flex items-center gap-3">
              <img
                className="w-10 h-10 rounded-full object-cover"
                src={testimonial.image}
                alt={testimonial.name}
              />

              <div>
                <p className="font-playfair text-lg leading-none">
                  {testimonial.name}
                </p>
                <p className="text-gray-500 text-sm mt-1">
                  {testimonial.address}
                </p>
              </div>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-1 mt-3">
              <StarRating />
            </div>

            {/* Review */}
            <p className="text-gray-500 text-sm leading-7 mt-3 min-h-[130px]">
              "{testimonial.review}"
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonial;
