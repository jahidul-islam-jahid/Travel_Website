import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-100 py-12 mt-15">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Company Info */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Touex</h2>
          <p className="text-gray-400">
            Explore the world with us. Find your perfect destination and enjoy
            unforgettable experiences.
          </p>
          <button className="btn btn-active px-6">Sing in</button>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li><a href="#" className="">Home</a></li>
            <li><a href="#" className="">Destinations</a></li>
            <li><a href="#" className="">Tours</a></li>
            <li><a href="#" className="">About Us</a></li>
            <li><a href="#" className="">Contact</a></li>
          </ul>
        </div>

        {/* Contact & Social */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Contact Us</h3>
          <p className="text-gray-400 mb-2">Email: info@travelco.com</p>
          <p className="text-gray-400 mb-4">Phone: +1 234 567 890</p>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-white">Facebook</a>
            <a href="#" className="hover:text-white">Twitter</a>
            <a href="#" className="hover:text-white">Instagram</a>
            <a href="#" className="hover:text-white">LinkedIn</a>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800 mt-8 pt-4 text-center text-gray-500 text-sm">
        &copy; 2025 TravelCo. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
