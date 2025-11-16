import React, { useEffect, useState } from "react";
import DestinationCard from "./DestinationCard";

function Destination() {
  const [destinations, setDestination] = useState([]);
  useEffect(() => {
    fetch("destination.json")
      .then((res) => res.json())
      .then((data) => setDestination(data));
  }, []);
  return (
    <div>
      <div className="container mx-auto px-4 py-12 flex justify-center">
        <div className="text-center max-w-2xl">
          <p className="text-sm text-blue-500 font-semibold uppercase tracking-wide">
            Most Popular Tour Packages
          </p>
          <h1 className="text-4xl font-extrabold text-gray-900 mt-4">
            Our Best Destination
          </h1>
          <p className="text-gray-600 mt-4 text-lg">
            Are you tired of the typical tourist destinations and looking to
            step out of your comfort zone travel?
          </p>
        </div>
      </div>

      <div className="grid grid-cols-4 container mx-auto gap-10 pt-10">
        {destinations.map((destination) => (
          <DestinationCard destination={destination} />
        ))}
      </div>
    </div>
  );
}

export default Destination;
