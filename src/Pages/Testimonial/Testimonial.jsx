import React from "react";
import { FaStar } from "react-icons/fa";

function TestimonialSection() {
  const testimonials = [
    {
      id: 1,
      name: "Michael Johnson",
      role: "Traveler from USA",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      review:
        "The trip was absolutely amazing! Everything was perfectly organized and the experience was unforgettable. I highly recommend this agency.",
      rating: 5,
    },
    {
      id: 2,
      name: "Sophia Williams",
      role: "Traveler from UK",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
      review:
        "Bali tour was one of the best experiences of my life. The guides were friendly, and the service was exceptional. Definitely coming back!",
      rating: 5,
    },
    {
      id: 3,
      name: "Daniel Brown",
      role: "Traveler from Australia",
      image: "https://randomuser.me/api/portraits/men/65.jpg",
      review:
        "Loved the Paris getaway package! Beautiful places, great service, and well-planned schedule. Highly satisfied!",
      rating: 4,
    },
  ];

  return (
    <section className="py-20 ">
      <div className="container mx-auto text-center mb-12">
        <h4 className="text-purple-600 font-semibold">Our Testimonials</h4>
        <h1 className="text-4xl font-bold mt-2">What Our Travelers Say</h1>
        <p className="text-gray-600 mt-3">
          Real experiences from our happy tourists around the world.
        </p>
      </div>

      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((t) => (
          <div
            key={t.id}
            className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition"
          >
            {/* User Image */}
            <img
              src={t.image}
              alt={t.name}
              className="w-20 h-20 object-cover rounded-full mx-auto mb-4"
            />

            {/* Rating */}
            <div className="flex justify-center mb-3">
              {[...Array(t.rating)].map((_, i) => (
                <FaStar key={i} className="text-yellow-400 text-xl" />
              ))}
            </div>

            {/* Review */}
            <p className="text-gray-600 italic mb-5">“{t.review}”</p>

            {/* User Info */}
            <h3 className="font-bold text-lg">{t.name}</h3>
            <p className="text-gray-500 text-sm">{t.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default TestimonialSection;
