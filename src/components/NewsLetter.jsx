import React from "react";
import { assets } from "../assets/assets";
import Title from "./Title";

const NewsLetter = () => {
  return (
    <div className="flex flex-col items-center max-w-5xl lg:w-full rounded-2xl px-4 py-8 md:py-10 mx-2 lg:mx-auto my-20 bg-gray-900 text-white">
      <Title
        title="Stay Inspired"
        subTitle="Join our newsletter and be the first to discover new destinations, exclusive offers, and travel inspiration."
      />

      <div className="flex flex-col md:flex-row items-center justify-center gap-3 mt-4">
        <input
          type="text"
          placeholder="Enter your email"
          className="bg-white/10 border border-white/20 rounded outline-none
          px-4 py-2 w-full max-w-64 text-sm
          placeholder:text-gray-400"
        />

        <button
          className="flex items-center justify-center gap-2
          bg-black rounded px-5 md:px-6 py-2
          active:scale-95 transition-all group"
        >
          <span className="text-sm">Subscribe</span>

          <img
            src={assets.arrowIcon}
            alt="arrow-icon"
            className="w-3 invert group-hover:translate-x-1 transition-all"
          />
        </button>
      </div>

      <p className="text-gray-400 text-[11px] text-center mt-4">
        By subscribing, you agree to our Privacy Policy and consent to receive
        updates.
      </p>
    </div>
  );
};

export default NewsLetter;
