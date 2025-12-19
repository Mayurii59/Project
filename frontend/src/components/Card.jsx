import React from "react";
import { useNavigate } from "react-router-dom";

const Card = ({ image, title, description, buttonText, navigateTo }) => {
  const navigate = useNavigate();

  return (
    <div className="bg-background  rounded-2xl shadow-lg overflow-hidden w-80 hover:shadow-2xl transition-all duration-300">
      <img
        src={image}
        alt={title}
        className="w-full transition-all duration-400 hover:scale-110 ease-in-out h-48 object-cover"
      />
      <div className="p-5">
        <h2 className="text-xl font-bold mb-2 text-gray-800">{title}</h2>
        <p className="text-gray-600 text-sm mb-4">{description}</p>
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          onClick={() => navigate(navigateTo)}
        >
          {buttonText}
        </button>
      </div>
    </div>
  );
};

export default Card;
