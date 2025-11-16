import React from "react";
import { FaRegUser, FaUserTag } from "react-icons/fa";
import { MdOutlineAddIcCall } from "react-icons/md";
import { Link } from "react-router";

function Header() {
  return (
    <div className="top-0 sticky bg-white z-50">
      <div className="container mx-auto flex justify-between py-5 pb-10 items-center ">
        <div className="flex gap-5 text-xl">
          <Link to="/">Home</Link>
          <Link to="/trip">Trip</Link>
          <Link to="/destination">Destination</Link>
          <Link to="/package">Package</Link>
          <Link to="/testimonial">Testimonial</Link>
          <Link to="/footer">Footer</Link>
        </div>
        <div>
          <img src="/public/logo-black.png" alt="" />
        </div>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1">
            <MdOutlineAddIcCall className="text-2xl" />
            <span className="text-sm">
              <p>Call us</p>
              <p>+880 1690030190</p>
            </span>
          </span>
          <button className="btn bg-blue-700 rounded-full px-6 text-white">
            <FaRegUser className="text-xl" />
            Log in
          </button>
        </div>
      </div>
    </div>
  );
}

export default Header;
