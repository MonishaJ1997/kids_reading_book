import React from "react";

// Section 1
const HeroSection1 = () => {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between px-6 md:px-20 py-12 bg-[#03194f] text-white">
  {/* Left content */}
  <div className="md:w-5/12 space-y-6"> {/* decreased from 1/2 to 5/12 */}
    <h1 className="text-4xl md:text-5xl font-bold">
      Read together from anywhere
    </h1>
    <p className="text-xl font-light tracking-wide">
      BookChat™ by Readeo lets you enjoy more time with the little ones in your life,
      even when you're apart by combining video chat with over 1,500 digital kids' books.
    </p>
    <div className="flex space-x-4">
      <button className="bg-[#f47c26] px-6 py-3 rounded font-bold">
        TRY IT FOR FREE
      </button>
<button className="flex items-center space-x-3 text-white font-bold   rounded-lg transition">
  {/* White thin border + blue circle + bigger white play icon */}
  <span className="h-10 w-10 rounded-full flex items-center justify-center bg-white border-[1px] border-white">
    <span className="h-8 w-8 bg-[#001a57] rounded-full flex items-center justify-center">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-5 w-5 text-white"
        fill="currentColor"
        viewBox="0 0 24 24"
      >
        <path d="M8 5v14l11-7z" />
      </svg>
    </span>
  </span>
  <span>SEE IT IN ACTION</span>
</button>


    </div>
  </div>

  {/* Right image */}
  <div className="w-full md:w-7/12 flex justify-center items-center"> {/* increased from 1/2 to 7/12 */}
    <img
      src="/KIDS/home1.png"
      alt="video"
      className="w-full h-full max-h-[700px] object-cover rounded-lg shadow-lg"
    />
  </div>
</section>
  );
};

// Section 2
const HeroSection2 = () => {
  return (
    <section className="flex flex-col-reverse md:flex-row items-center justify-between px-6 md:px-16 py-12 bg-[#F1F6EF] border-b border-gray-300">
      {/* Left: Image */}
      <div className="w-full md:w-1/2 flex justify-center md:justify-start mt-8 md:mt-0">
        <img
          src="/KIDS/laptop.png"
          alt="Laptop"
          className="w-full max-w-md object-contain"
        />
      </div>

      {/* Right: Text */}
      <div className="w-full md:w-1/2 text-center md:text-left space-y-4 md:space-y-6">
        <h1 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
          More storytime means more quality time
        </h1>
        <p className="text-lg md:text-xl font-normal text-black mb-6 md:mb-8 tracking-wide">
          Our patented BookChat platform makes it easier to capture kids’ attention.
          By combining interactive, digitized books with video chat, BookChat sessions
          last almost 10 minutes longer than traditional video calls.
        </p>
        <button className="bg-[#f47c26] hover:bg-orange-600 text-white font-semibold text-lg md:text-xl px-8 py-4 rounded-lg transition duration-300">
          SIGN UP FOR FREE
        </button>
      </div>
    </section>
  );
};



const HeroSection3 = () => {
  return (
    <section className="flex flex-col-reverse md:flex-row items-center justify-between px-6 md:px-20 py-16 bg-white">
      {/* Left: Text */}
      <div className="w-full md:w-1/2 text-center md:text-left space-y-6">
        <h2 className="text-3xl md:text-4xl font-bold text-blue-900">
          Give the whole family the gift of reading
        </h2>
        <p className="text-black text-lg md:text-xl font-normal">
          When you sign up for a Readeo Gold Family Plan, you can share your gold benefits
          with four others - who will all have access to our entire library. Kids can explore
          countless stories on their own or with you during your next BookChat.
        </p>
        <button className="bg-[#f47c26] hover:bg-orange-600 text-white font-semibold text-base md:text-lg px-6 py-3 rounded-lg transition duration-300">
          GET THE FAMILY PLAN
        </button>
      </div>

      {/* Right: Image collage */}
      <div className="w-full md:w-1/2 flex justify-center md:justify-end relative mt-8 md:mt-0">
        <div className="relative w-80 h-80 md:w-[400px] md:h-[400px]">
          <img
            src="/KIDS/family.png"
            alt="Family"
            className="w-full h-full object-cover rounded-lg"
          />
        </div>
      </div>
    </section>
  );
};



const HeroSection4 = () => {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between px-6 md:px-20 py-12 bg-[#A9DFED]">
      {/* Left - Image */}
      <div className="mb-8 md:mb-0 md:w-1/2 flex justify-center">
        <div className="relative">
          <img
            src="/KIDS/about.png"
            alt="Laptop"
            className="w-full max-w-md "
          />
          {/* Play button overlay 
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 bg-white bg-opacity-75 rounded-full flex items-center justify-center cursor-pointer hover:bg-orange-500 transition-colors duration-300">
             <svg
              width="32"
              height="32"
              viewBox="0 0 48 48"
              fill="white"
              xmlns="http://www.w3.org/2000/svg"
              className="transition-all duration-300 group-hover:fill-white"
            >
              <polygon points="18,13 36,24 18,35" />
            </svg>*/}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <button className="flex items-center justify-center w-20 h-20 bg-white/0 rounded-full border-2 border-white 
                             transition-all duration-300 hover:bg-orange-400 group">
            <svg
              width="32"
              height="32"
              viewBox="0 0 48 48"
              fill="white"
              xmlns="http://www.w3.org/2000/svg"
              className="transition-all duration-300 group-hover:fill-white"
            >
              <polygon points="18,13 36,24 18,35" />
            </svg>
          </button>
        
               
              
          
          </div>
        </div>
      </div>

      {/* Right - Text */}
      <div className="md:w-1/2 text-center md:text-left space-y-4 md:space-y-6">
        <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
          How does BookChat work?
        </h2>
        <p className="text-black text-lg md:text-xl font-normal mb-6">
          All you need is a high-speed internet connection, webcam, and Readeo
          account. Easily access BookChat on an internet browser with your PC,
          laptop, or tablet—and let the stories begin.
        </p>
        <button className="bg-[#f47c26] hover:bg-orange-600 text-white font-semibold text-base md:text-lg py-3 px-6 rounded-md transition-colors duration-300">
          LEARN MORE
        </button>
      </div>
    </section>
  );
};



const HeroSection5 = () => {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between px-6 md:px-16 lg:px-24 py-16 bg-white">
      
      {/* Left Content */}
      <div className="max-w-xl text-center md:text-left space-y-4 md:space-y-6">
        <h2 className="text-3xl md:text-4xl lg:text-4xl font-bold text-blue-900 leading-snug">
          A good book can bridge any distance
        </h2>

        <p className="text-black text-lg md:text-xl font-normal leading-relaxed">
          Stories have the power to bring people together. Visit our
          ever-growing library of carefully curated titles, and enjoy
          thousands of books you and your family can explore—anytime, anywhere.
        </p>

        <button className="bg-[#F47C26] hover:bg-orange-600 text-white font-semibold text-base md:text-lg px-6 py-3 rounded-md shadow-md transition duration-300">
          BROWSE THE LIBRARY
        </button>
      </div>

      {/* Right Image */}
      <div className="mt-10 md:mt-0 w-full md:w-1/2 flex justify-center">
        <img
          src="/KIDS/book.png"
          alt="book"
          className="w-full max-w-md lg:max-w-lg object-contain"
        />
      </div>
    </section>
  );
};


const HeroSection6 = () => {
  return (
    <section className="flex flex-col md:flex-row w-full">
      {/* Left: Testimonial */}
      <div className="md:w-1/2 bg-[#a20b32] flex flex-col items-center py-16 px-6 md:px-12 text-white">
        <div className="bg-[#85002b] rounded-md p-6 md:p-8 shadow-md max-w-lg w-full text-left">
          <p className="text-lg md:text-xl font-normal leading-relaxed">
            “This morning my grandson woke up and said he wanted to read with
            Gramma BEFORE he went outside to play! He always thanks me for
            reading to him. Thank you for a wonderful app!”
          </p>
        </div>

        {/* Nadine name outside box, aligned right */}
        <p className="mt-4 italic text-lg w-full text-right">—Nadine B.</p>

        {/* Dots centered */}
        <div className="flex justify-center space-x-2 mt-6 w-full">
          <span className="w-3 h-3 bg-white rounded-full"></span>
          <span className="w-3 h-3 bg-[#85002b] rounded-full"></span>
          <span className="w-3 h-3 bg-[#85002b] rounded-full"></span>
          <span className="w-3 h-3 bg-[#85002b] rounded-full"></span>
          <span className="w-3 h-3 bg-[#85002b] rounded-full"></span>
        </div>
      </div>

      {/* Right: Logos */}
      <div className="md:w-1/2 bg-[#7e0026] text-white flex flex-col justify-center items-center py-16 px-6 md:px-12 text-center">
        <h3 className="text-xl md:text-2xl font-semibold mb-6">
          Rave reviews for Readeo's BookChat
        </h3>
        <div className="flex flex-col md:flex-row justify-center items-center gap-10 md:gap-12 w-full">
          <img
            src="/KIDS/add.png"
            alt="add"
            className="h-20 md:h-28 w-auto object-contain"
          />
          {/* Add more logos as needed */}
        </div>
      </div>
    </section>
  );
};




// Main page component
const HomePage = () => {
  return (
    <div>
      <HeroSection1 />
      <HeroSection2 />
      <HeroSection3 />
      <HeroSection4 />
      <HeroSection5 />
      <HeroSection6 />
    </div>
  );
};

export default HomePage;
