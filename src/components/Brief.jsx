import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const books = [
  "/KIDS/image1.png",
  "/KIDS/image2.png",
  "/KIDS/image3.png",
  "/KIDS/image4.png",
  "/KIDS/image5.png"
];

const Brief = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const initialIndex = id ? Number(id) - 1 : 0;
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : prev));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev < books.length - 1 ? prev + 1 : prev));
  };

  return (
    <div className="relative bg-[#b8d3e7] min-h-screen">

      {/* Top Section Blue */}
      <div className="bg-[#03194f] w-full py-4 flex justify-end pr-10">
        <button
          onClick={() => navigate("/library")}
          className="bg-[#FF7A00] hover:bg-[#ff8b3a] text-white font-bold px-8 py-2 rounded-md"
        >
          EXIT
        </button>
      </div>

      {/* Carousel */}
      <div className="relative flex justify-center items-center mt-6">

        {/* Left Arrow */}
        <button
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className="absolute left-6 top-1/2 transform -translate-y-1/2 
                     h-14 w-14 bg-[#1E3A8A] rounded-full flex items-center justify-center 
                     shadow-lg hover:scale-110 transition disabled:opacity-40"
        >
          <span className="text-white text-4xl">&#8249;</span>
        </button>

        {/* Image 
        <img
          src={books[currentIndex]}
          alt={`Book ${currentIndex + 1}`}
          className="w-[85%] h-[100vh] object-contain rounded-lg "
        />*/}

<div className="flex justify-center">
  <img
    src={books[currentIndex]}
    alt={`Book ${currentIndex + 1}`}
    className="w-[85%] h-[140vh] md:h-[150vh] lg:h-[160vh] object-contain rounded-lg"
  />
</div>





        {/* Right Arrow */}
        <button
          onClick={handleNext}
          disabled={currentIndex === books.length - 1}
          className="absolute right-6 top-1/2 transform -translate-y-1/2 
                     h-14 w-14 bg-[#1E3A8A] rounded-full flex items-center justify-center 
                     shadow-lg hover:scale-110 transition disabled:opacity-40"
        >
          <span className="text-white text-4xl">&#8250;</span>
        </button>
      </div>
    </div>
  );
};

export default Brief;
