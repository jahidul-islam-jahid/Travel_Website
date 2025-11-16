import React from "react";
import Trip from "../TripPage/Trip";
import Destination from "../Destination/Destination";
import TravelSection from "../Travel/Traveel";
import TestimonialSection from "../Testimonial/Testimonial";

function Home() {
  return (
    <div>
      <div className="container mx-auto pb-25">
        <div className=" heroImage">
          <h1 className="text-6xl text-white italic">
            Let’s Discover The World !
          </h1>
        </div>

        <div className="relative flex justify-center">
          <div className="bg-white shadow-xl rounded-2xl px-8 py-12 flex flex-wrap justify-center gap-8 absolute -top-16">
            <div className="flex items-center gap-2 border border-gray-200 rounded-xl px-4 py-2 w-[200px] cursor-pointer hover:bg-gray-50 transition">
              <span className="text-gray-700 flex-1">Location</span>
            </div>

            <div className="flex items-center gap-2 border border-gray-200 rounded-xl px-4 py-2 w-[200px] cursor-pointer hover:bg-gray-50 transition">
              <span className="text-gray-700 flex-1">Trip Types</span>
            </div>

            <div className="flex items-center gap-2 border border-gray-200 rounded-xl px-4 py-2 w-[200px] cursor-pointer hover:bg-gray-50 transition">
              <span className="text-gray-700 flex-1">1 Day - 2 Days</span>
            </div>

            <div className="flex items-center gap-2 border border-gray-200 rounded-xl px-4 py-2 w-[200px] cursor-pointer hover:bg-gray-50 transition">
              <span className="text-gray-700 flex-1">$11 - $450</span>
            </div>
          </div>
        </div>
      </div>
      <Trip></Trip>
      <TravelSection></TravelSection>
      <Destination></Destination>
      <TestimonialSection></TestimonialSection>
    </div>
  );
}

export default Home;
