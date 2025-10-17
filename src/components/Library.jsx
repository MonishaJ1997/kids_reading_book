import React, { useState } from "react";
import { Link } from "react-router-dom";

const LibrarySection1 = () => {
  return (
    <div className="flex flex-col items-center justify-center px-4 py-10 text-center bg-white">
      <h1 className="text-3xl md:text-5xl font-bold text-[#002060] mb-4">
        Welcome to our library
      </h1>
      <p className="text-base md:text-lg text-black mb-6 whitespace-nowrap overflow-x-auto">
        Explore 1000+ award-winning titles from publishers like Simon & Schuster,
        Candlewick Press, ABRAMS, and more.
      </p>

      <Link
        to="/Trial"
        className="bg-[#f47c26] hover:bg-orange-500 text-white font-bold py-3 px-8 rounded-md shadow-md transition-colors duration-300"
      >
        START BOOK CHAT
      </Link>
    </div>
  );
};


const LibrarySection2 = () => {
  const [ageFilter, setAgeFilter] = useState("All Ages");
  const images = Array.from({ length: 20 }, (_, i) => `/KIDS/book${i + 1}.jpg`);

  return (
    <div className="bg-[#b8d3e7] p-6 pt-16 relative">
      {/* Centered Age Dropdown */}
     {/* Age Dropdown - Move to Right */}
{/* Age Dropdown - Orange Hover Fix */}
<div className="absolute -top-6 right-6">
  <select
    value={ageFilter}
    onChange={(e) => setAgeFilter(e.target.value)}
    className="bg-orange-500 text-white font-bold p-2 px-6 rounded-md shadow-md focus:outline-none cursor-pointer"
  >
    <option className="bg-orange-500 text-white hover:bg-orange-600" value="Age">Age</option>
    <option className="bg-orange-500 text-white hover:bg-orange-600" value="0-2">0-2 yrs</option>
    <option className="bg-orange-500 text-white hover:bg-orange-600" value="3-5">3-5 yrs</option>
    <option className="bg-orange-500 text-white hover:bg-orange-600" value="5-6">5-6 yrs</option>
    <option className="bg-orange-500 text-white hover:bg-orange-600" value="6-7">6-7 yrs</option>
  </select>
</div>



      {/* Section Title */}
      <h2 className="text-xl md:text-2xl font-bold text-[#002060] text-center mb-6">
       
      </h2>

      {/* Books grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {images.map((img, index) => (
          <Link to={`/Brief/${index + 1}`} key={index}>
            <div
              className="w-full bg-white shadow-md overflow-hidden  transition"
              style={{ height: "230px" }}
            >
              <img
                src={img}
                className="w-full h-full object-cover"
                alt={`Book ${index + 1}`}
              />
            </div>
          </Link>
        ))}
      </div>

      {/* Load More Button */}
      <div className="w-full flex justify-center mt-6">
        <button className="bg-[#f47c26] hover:bg-orange-600 text-white font-semibold text-base md:text-lg py-3 px-10 rounded-md transition">
          LOAD MORE
        </button>
      </div>
    </div>
  );
};




const LibraryPage = () => {
  return (
    <div>
      <LibrarySection1 />
      <LibrarySection2 />
    </div>
  );
};

export default LibraryPage;
