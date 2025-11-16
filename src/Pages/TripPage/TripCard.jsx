import React from "react";
import { MdAccessTime } from "react-icons/md";

function TripCard({ trip }) {
  return (
    <div className="container mx-auto justify-center">
      {
        <div className="w-[350px] bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition">
          {/* Image section */}
          <div className="relative">
            <img
              src={trip.image}
              alt="Tour"
              className="w-full h-[180px] object-cover"
            />

            {/* New badge */}
            <span className="absolute top-2 left-2 bg-green-500 text-white text-xs font-semibold px-2 py-1 rounded">
              {trip.location}
            </span>

            {/* Price tag */}
            <span className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-purple-600 text-white text-sm font-semibold px-3 py-1 rounded-full">
              ${trip.price} <span className="text-md font-bold">/{trip.people}</span>
            </span>
          </div>

          {/* Content */}
          <div className="p-4 space-y-2 text-center">
            <h3 className="font-semibold text-lg">{trip.title}</h3>
            <div className="flex items-center justify-center gap-1 text-gray-600 text-sm">
              <span>{trip.description}</span>
            </div>

            <div className="flex items-center justify-center gap-1 text-gray-600 text-sm">
               <MdAccessTime className="text-xl" /> 
              <span>{trip.duration}</span>
            </div>
            <div>
                <button className="bg-purple-600 hover:bg-purple-800 text-white px-4 py-2 rounded-full cursor-pointer mt-2 duration-700">{trip.buttonText}</button>
            </div>
          </div>
        </div>
      }
    </div>
  );
}

export default TripCard;
