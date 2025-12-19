import React from "react";

const Hero = () => {
  return (
    <section className="relative w-full overflow-hidden">
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        className="absolute top-0 left-0 w-full h-full object-cover -z-10"
      >
        <source
          src="https://www.w3schools.com/howto/rain.mp4" // Replace with your video
          type="video/mp4"
        />
        Your browser does not support the video tag.
      </video>

      {/* Overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-black/50 -z-5"></div>

      <div className="max-w-7xl mx-auto py-20 px-6 relative z-10">
        {/* Top Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <h2 className="text-5xl lg:text-6xl font-extrabold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent animate-slideInLeft">
              Not Your Average Realtor
            </h2>

            <p className="text-gray-500 max-w-md animate-slideInLeft delay-200">
              You need an agent who knows how to effectively market your home
              and guide you through the buying process with confidence.
            </p>

            <button className="mt-6 px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-lg transition transform hover:scale-105">
              Get Started
            </button>
          </div>

          {/* Right Images */}
          <div className="relative flex justify-center items-center">
            {/* Big Circle */}
            <div className="w-72 h-72 rounded-full overflow-hidden shadow-2xl animate-float">
              <img
                src="https://images.unsplash.com/photo-1607746882042-944635dfe10e"
                alt="Realtor"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Small Circle Top Right */}
            <div className="absolute top-0 right-10 w-32 h-32 rounded-full overflow-hidden shadow-md animate-float delay-500">
              <img
                src="https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e"
                alt="Clients"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Small Circle Bottom Right */}
            <div className="absolute bottom-0 right-0 w-32 h-32 rounded-full overflow-hidden shadow-md animate-float delay-700">
              <img
                src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e"
                alt="Agent"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="mt-24 text-center relative z-10">
          <h3 className="text-4xl lg:text-5xl font-extrabold mb-12 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500 animate-slideInUp">
            Why Choose Us?
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Card 1 */}
            <div className="relative group bg-gradient-to-br from-blue-500/30 to-purple-500/30 backdrop-blur-lg rounded-3xl p-8 shadow-lg hover:shadow-2xl transform hover:scale-105 transition duration-500 animate-slideInUp delay-200">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-white/30 flex items-center justify-center text-3xl text-white group-hover:animate-bounce transition">
                🏠
              </div>
              <h4 className="text-xl font-bold mb-2 text-white">
                Potential ROI
              </h4>
              <p className="text-gray-200 text-sm mt-2">
                Maximize your property value with data-driven insights and smart
                pricing strategies.
              </p>
            </div>

            {/* Card 2 */}
            <div className="relative group bg-gradient-to-br from-pink-500/30 to-yellow-400/30 backdrop-blur-lg rounded-3xl p-8 shadow-lg hover:shadow-2xl transform hover:scale-105 transition duration-500 animate-slideInUp delay-400">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-white/30 flex items-center justify-center text-3xl text-white group-hover:animate-bounce transition">
                🎨
              </div>
              <h4 className="text-xl font-bold mb-2 text-white">Design</h4>
              <p className="text-gray-200 text-sm mt-2">
                Professional design and staging that attracts the right buyers
                instantly.
              </p>
            </div>

            {/* Card 3 */}
            <div className="relative group bg-gradient-to-br from-green-400/30 to-teal-500/30 backdrop-blur-lg rounded-3xl p-8 shadow-lg hover:shadow-2xl transform hover:scale-105 transition duration-500 animate-slideInUp delay-600">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-white/30 flex items-center justify-center text-3xl text-white group-hover:animate-bounce transition">
                📈
              </div>
              <h4 className="text-xl font-bold mb-2 text-white">Marketing</h4>
              <p className="text-gray-200 text-sm mt-2">
                Advanced marketing strategies to reach qualified buyers faster.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
