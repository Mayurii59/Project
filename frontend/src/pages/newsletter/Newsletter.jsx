import React from "react";

const Newsletter = () => {
  return (
    <section className="w-full  py-16 px-4 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        {/* Card */}
        <div className="bg-white rounded-2xl shadow-md p-10 text-center border border-gray-200">
          <h2 className="text-3xl font-semibold text-gray-800 mb-3">
            Stay Updated
          </h2>

          <p className="text-gray-500 mb-8">
            Get marketing tips, case studies & growth hacks in your inbox
          </p>

          {/* Input + Button */}
          <div className="flex flex-col sm:flex-row items-center gap-4 max-w-2xl mx-auto">
            <input
              type="email"
              placeholder="Enter your email address"
              className="w-full px-5 py-3 rounded-md border border-gray-300 
                         focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <button
              className="w-full sm:w-auto px-6 py-3 rounded-md 
                         bg-blue-600 text-white font-medium
                         hover:bg-blue-700 transition"
            >
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
