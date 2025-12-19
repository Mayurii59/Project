import React, { useEffect, useState } from "react";
import Tilt from "react-parallax-tilt";
import profileImg from "../../assets/profile1Copy.png";
import profile2 from "../../assets/profile2Copy.png";
import profile3 from "../../assets/profile3Copy.png";

import profile5 from "../../assets/profile5Copy.png";
const defaultClients = [
  {
    name: "Juhi Smith",
    role: "CEO, Foreclosure",
    image: profileImg,
    testimonial:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    name: "Shiv Kayak",
    role: "Brand Designer",
    image: profile2,
    testimonial:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    name: "Zoya Lepore",
    role: "CEO, Foreclosure",
    image: profile3,
    testimonial:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    name: "Jack Marry",
    role: "Marketing Manager at Mixit",
    image: profile2,
    testimonial:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    name: "Janny Deo",
    role: "Sales Rep at Alibaba",
    image: profile5,
    testimonial:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
];
const OurClients = () => {
  const [clients, setClients] = useState(defaultClients);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    const fetchClients = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch("http://localhost:5000/api/clients", {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
        const data = await res.json();
        // map backend shape to UI-friendly shape
        const mapped = data.map((c) => ({
          name: c.name || "Unnamed",
          role: c.designation || "",
          image: c.image || profileImg,
          testimonial: c.description || "",
        }));
        setClients(mapped.length ? mapped : defaultClients);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Failed to load clients");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchClients();
    return () => controller.abort();
  }, []);

  const getImageUrl = (imagePath) => {
    if (!imagePath) return profileImg;
    if (imagePath.startsWith("http://") || imagePath.startsWith("https://"))
      return imagePath;
    return `http://localhost:5000/${imagePath.replace(/^\//, "")}`;
  };

  return (
    <div className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-16 text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500 animate-slideInUp">
        Happy Clients
      </h2>

      {loading && (
        <div className="text-center text-gray-500">Loading clients…</div>
      )}
      {error && (
        <div className="text-center text-red-500">
          Error loading clients: {error}
        </div>
      )}

      <div className="flex overflow-x-auto space-x-8 px-6 sm:px-12 snap-x snap-mandatory scrollbar-thin scrollbar-thumb-blue-300 scrollbar-track-gray-100">
        {clients.map((client, index) => (
          <Tilt
            key={index}
            glareEnable={true}
            glareMaxOpacity={0.2}
            glareColor="#ffffff"
            glarePosition="all"
            scale={1.05}
            tiltMaxAngleX={15}
            tiltMaxAngleY={15}
            className="flex-none w-72 sm:w-80 snap-start"
          >
            <div className="relative bg-white/20 backdrop-blur-lg rounded-3xl shadow-2xl p-8 transform transition-transform duration-500 hover:shadow-3xl hover:bg-gradient-to-br hover:from-blue-100/30 hover:to-purple-100/30">
              {/* Profile Image */}
              <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 w-28 h-28 rounded-full overflow-hidden border-4 border-white shadow-xl hover:scale-110 transition-transform duration-300 ease-in-out mt-12">
                <img
                  src={getImageUrl(client.image)}
                  alt={client.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Testimonial */}
              <p className="text-gray-800 mt-20 mb-4 text-sm italic relative">
                <span className="text-3xl absolute -left-3 -top-2 text-blue-400 font-bold">
                  “
                </span>
                {client.testimonial}
                <span className="text-3xl absolute -right-3 -bottom-2 text-blue-400 font-bold">
                  ”
                </span>
              </p>

              {/* Name and Role */}
              <h3 className="text-blue-700 font-bold text-lg mt-2">
                {client.name}
              </h3>
              <p className="text-gray-500 text-sm">{client.role}</p>
            </div>
          </Tilt>
        ))}
      </div>
    </div>
  );
};

export default OurClients;
