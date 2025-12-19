import React from "react";

const Contact = () => {
  return (
    <div className="min-h-screen w-full h-8 flex items-center justify-center bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 px-4 ">
      {/* Card */}
      <div className="w-full max-w-lg bg-[#4f5868] rounded-2xl shadow-xl p-8">
        {/* Heading */}
        <h2 className="text-3xl font-bold text-white text-center mb-8">
          Get a Free <br /> Consultation
        </h2>

        {/* Form */}
        <form className="space-y-5">
          <input
            type="text"
            placeholder="Full Name"
            className="w-full px-4 py-3 rounded-md bg-transparent border border-gray-300 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-400"
          />

          <input
            type="email"
            placeholder="Enter Email Address"
            className="w-full px-4 py-3 rounded-md bg-transparent border border-gray-300 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-400"
          />

          <input
            type="text"
            placeholder="Mobile Number"
            className="w-full px-4 py-3 rounded-md bg-transparent border border-gray-300 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-400"
          />

          <input
            type="text"
            placeholder="Area, City"
            className="w-full px-4 py-3 rounded-md bg-transparent border border-gray-300 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-400"
          />

          {/* Button */}
          <button
            type="submit"
            className="w-full mt-4 bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-md font-semibold transition"
          >
            Get Quick Quote
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
