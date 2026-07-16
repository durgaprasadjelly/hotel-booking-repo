import React from "react";
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <footer className="bg-[#F6F9FC] text-gray-600 pt-6 px-6 md:px-16 lg:px-24 xl:px-32 mt-10">
      <div className="flex flex-wrap justify-between gap-6 md:gap-4">
        {/* Left Section */}
        <div className="max-w-[260px]">
          <img
            src={assets.logo}
            alt="logo"
            className="h-6 mb-2 invert opacity-80"
          />

          <p className="text-sm leading-[1.4]">
            Discover the world's most extraordinary places to stay, from
            boutique hotels to luxury villas and private islands.
          </p>

          <div className="flex items-center gap-2.5 mt-3">
            <img
              src={assets.instagramIcon}
              alt="instagram"
              className="w-3.5 cursor-pointer hover:opacity-70 transition"
            />

            <img
              src={assets.facebookIcon}
              alt="facebook"
              className="w-3.5 cursor-pointer hover:opacity-70 transition"
            />

            <img
              src={assets.twitterIcon}
              alt="twitter"
              className="w-3.5 cursor-pointer hover:opacity-70 transition"
            />

            <img
              src={assets.linkendinIcon}
              alt="linkedin"
              className="w-3.5 cursor-pointer hover:opacity-70 transition"
            />
          </div>
        </div>

        {/* Company */}
        <div>
          <h3 className="font-playfair text-[15px] text-gray-900 mb-2">
            COMPANY
          </h3>

          <ul className="space-y-1 text-sm">
            <li>
              <a href="#" className="hover:text-black transition">
                About
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-black transition">
                Careers
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-black transition">
                Press
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-black transition">
                Blog
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-black transition">
                Partners
              </a>
            </li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="font-playfair text-[15px] text-gray-900 mb-2">
            SUPPORT
          </h3>

          <ul className="space-y-1 text-sm">
            <li>
              <a href="#" className="hover:text-black transition">
                Help Center
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-black transition">
                Safety Information
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-black transition">
                Cancellation Options
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-black transition">
                Contact Us
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-black transition">
                Accessibility
              </a>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="max-w-[260px]">
          <h3 className="font-playfair text-[15px] text-gray-900 mb-2">
            STAY UPDATED
          </h3>

          <p className="text-sm leading-[1.4]">
            Subscribe to our newsletter for inspiration and special offers.
          </p>

          <div className="flex items-center mt-3">
            <input
              type="email"
              placeholder="Your email"
              className="flex-1 h-8 px-3 text-sm bg-white border border-gray-300 rounded-l-md outline-none"
            />

            <button className="flex items-center justify-center h-8 w-8 bg-black rounded-r-md hover:bg-gray-800 transition">
              <img
                src={assets.arrowIcon}
                alt="arrow"
                className="w-2.5 invert"
              />
            </button>
          </div>
        </div>
      </div>

      <hr className="border-gray-300 mt-6" />

      {/* Bottom Footer */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-1 py-3 text-sm">
        <p>© {new Date().getFullYear()} QuickStay. All rights reserved.</p>

        <ul className="flex items-center gap-4">
          <li>
            <a href="#" className="hover:text-black transition">
              Privacy
            </a>
          </li>

          <li>
            <a href="#" className="hover:text-black transition">
              Terms
            </a>
          </li>

          <li>
            <a href="#" className="hover:text-black transition">
              Sitemap
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
};

export default Footer;
