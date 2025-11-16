import React from "react";
import { FaMapMarkedAlt, FaShieldAlt } from "react-icons/fa";

function TravelSection() {
  return (
    <section className="py-20">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

        {/* LEFT CONTENT */}
        <div>
          <h4 className="text-purple-600 font-semibold mb-2">
            Dream Your Next Trip
          </h4>

          <h1 className="text-4xl font-bold leading-tight mb-5">
            Discover When Even<br />You Want To Go
          </h1>

          <p className="text-gray-600 mb-6">
            Are you tired of the typical tourist destinations and looking
            to step out of your comfort zone? Adventure travel may be
            the perfect solution for you!
          </p>

          {/* ICON ITEMS */}
          <div className="space-y-6 mb-8">
            <div className="flex items-start gap-4">
              <FaMapMarkedAlt className="text-4xl text-blue-600" />
              <div>
                <h3 className="text-xl font-semibold">Best Travel Agency</h3>
                <p className="text-gray-600">
                  Are you tired of the typical tourist destination and
                  looking to step out of your comfort.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <FaShieldAlt className="text-4xl text-blue-600" />
              <div>
                <h3 className="text-xl font-semibold">Secure Journey With Us</h3>
                <p className="text-gray-600">
                  Are you tired of the typical tourist destination and
                  looking to step out of your comfort.
                </p>
              </div>
            </div>
          </div>

          {/* BUTTON */}
          <button className="px-8 py-3 bg-purple-600 text-white font-semibold rounded-md hover:bg-purple-700 transition">
            BOOK YOUR TRIP →
          </button>
        </div>

        {/* RIGHT IMAGES */}
        <div className="relative flex justify-center">
          <img
            src="https://images.pexels.com/photos/2404370/pexels-photo-2404370.jpeg"
            alt="Main Travel"
            className="rounded-xl w-full h-[450px] object-cover"
          />

          <img
            src="https://images.pexels.com/photos/1533720/pexels-photo-1533720.jpeg"
            alt="Small Travel"
            className="absolute bottom-6 left-6 w-48 h-48 object-cover rounded-xl shadow-xl border-4 border-white"
          />

          <h1 className="absolute -right-16 top-1/2 -translate-y-1/2 text-[80px] font-bold text-gray-200 rotate-90 tracking-widest">
            TRAVEL
          </h1>
        </div>

      </div>
    </section>
  );
}

export default TravelSection;
