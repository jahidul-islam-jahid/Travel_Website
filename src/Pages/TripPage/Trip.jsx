import React, { useEffect, useState } from "react";
import TripCard from "./TripCard";

function Trip() {
  const [trips, setTrips] = useState([]);
  useEffect(() => {
    fetch("trip.json")
      .then((res) => res.json())
      .then((data) => setTrips(data));
  }, []);

  const [categories, setCategories] = useState([]);
  useEffect(() => {
    fetch("category.json")
      .then((res) => res.json())
      .then((data) => setCategories(data.categories));
  }, []);

  const [showCategory, setShowCategory] = useState(0);
  const filteredCategory = showCategory != 0? trips.filter((item)=>(item.id == showCategory)):trips


  return (
    <div>
      <div className="container mx-auto px-4 py-12 flex justify-center">
        <div className="text-center max-w-2xl">
          <p className="text-sm text-blue-500 font-semibold uppercase tracking-wide">
            Most Popular Tour Packages
          </p>
          <h1 className="text-4xl font-extrabold text-gray-900 mt-4">
            Something Amazing Waiting For you
          </h1>
          <p className="text-gray-600 mt-4 text-lg">
            Are you tired of the typical tourist destinations and looking to
            step out of your comfort zone travel?
          </p>
        </div>
      </div>
      <div className=" container mx-auto justify-center flex gap-4">
        <button
            onClick={() => {
              setShowCategory(0);
            }}
            className="btn bg-purple-600 text-white"
          >
            All
          </button>
        {categories?.map((category) => (

          <button
            onClick={() => {
              setShowCategory(category.id);
            }}
            className="btn bg-purple-600 text-white"
          >
            {category.name}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-4 py-10 gap-10 container mx-auto ">
        {filteredCategory.map((trip) => (
          <TripCard trip={trip} />
        ))}
      </div>
    </div>
  );
}

export default Trip;
