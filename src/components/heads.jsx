
import React, { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { HiMenu, HiX } from "react-icons/hi";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  // Blue top margin for Home & About
  const blueMarginPaths = ["/", "/about"];
  const isBlueMargin = blueMarginPaths.includes(location.pathname);

  const navItems = [
    { name: "HOME", path: "/" },
    { name: "SCHOOLS", path: "/schools" },
    { name: "LIBRARY", path: "/library" },
    { name: "PRICING", path: "/pricing" },
    { name: "ABOUT", path: "/about" },
  ];

  return (
    // Top margin with color per page
    <div
      className={`${isBlueMargin ? "bg-[#03194f]" : "bg-white"} w-full py-8`}
    >
      {/* Navbar container with visible 4-side border */}
      <header className="w-full border border-white bg-[#03194f] text-white flex items-center justify-between shadow-md">
        {/* Logo - left */}
        <div className="flex-shrink-0 px-4">
          <img src="/KIDS/logo.png" alt="Logo" className="w-13 h-auto" />
        </div>

        {/* Nav links + Login - right */}
        <div className="hidden md:flex items-center ml-auto space-x-6 px-4">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              end
              className={({ isActive }) =>
                `font-bold text-xl transition-colors duration-200 ${
                  isActive ? "text-[#6bb5ff]" : "text-white hover:text-[#f47c26]"
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}

          <button className="bg-[#f47c26] text-white px-4 py-2 rounded-md font-semibold hover:bg-[#ff8b3a] transition">
            LOGIN
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden ml-auto px-4">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <HiX size={30} /> : <HiMenu size={30} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="absolute top-full left-0 w-full bg-[#03194f] border border-white flex flex-col items-center py-6 space-y-4 md:hidden z-50">
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                end
                className={({ isActive }) =>
                  `font-semibold text-xl transition ${
                    isActive ? "text-[#6bb5ff]" : "text-white hover:text-[#f47c26]"
                  }`
                }
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </NavLink>
            ))}
            <button className="bg-[#f47c26] text-white px-6 py-2 rounded-md font-semibold hover:bg-[#ff8b3a] transition">
              LOGIN
            </button>
          </div>
        )}
      </header>
    </div>
  );
};

export default Header; 



const HeroSection4 = () => {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between px-6 md:px-20 py-12 bg-blue-200">
      {/* Left - Image */}
      <div className="mb-8 md:mb-0 md:w-1/2 flex justify-center">
        <div className="relative group">
         
            <img src="/KIDS/family.png" alt="Laptop" 
            className="w-full max-w-md rounded-lg transition-all duration-300 group-hover:ring-4 group-hover:ring-orange-500"
          />
          {/* Play button overlay */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 bg-white bg-opacity-75 rounded-full flex items-center justify-center cursor-pointer hover:bg-orange-500 transition-colors duration-300">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8 text-gray-800"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M14.752 11.168l-6.518-3.759A1 1 0 007 8.29v7.42a1 1 0 001.234.97l6.518-1.879a1 1 0 00.75-.97V12.14a1 1 0 00-.75-.972z"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Right - Text */}
      <div className="md:w-1/2 text-center md:text-left">
        <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
          How does BookChat work?
        </h2>
        <p className="text-gray-800 mb-6">
          All you need is a high-speed internet connection, webcam, and Readeo
          account. Easily access BookChat on an internet browser with your PC,
          laptop, or tablet—and let the stories begin.
        </p>
        <button className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-6 rounded-md transition-colors duration-300">
          LEARN MORE
        </button>
      </div>
    </section>
  );
};


const HeroSection6 = () => {
  return (
    <section className="flex flex-col md:flex-row w-full">
      {/* Left: Testimonial */}
      <div className="md:w-1/2 bg-[#a20b32] flex flex-col items-center md:items-start py-16 px-6 md:px-12 text-white">
        <div className="bg-[#85002b] rounded-md p-6 md:p-8 shadow-md max-w-lg w-full">
          <p className="text-lg md:text-xl font-normal leading-relaxed">
            “This morning my grandson woke up and said he wanted to read with
            Gramma BEFORE he went outside to play! He always thanks me for
            reading to him. Thank you for a wonderful app!”
          </p>
        </div>

        <p className="mt-4 italic text-lg text-white text-center md:text-left">
          —Nadine B.
        </p>

        {/* Dots */}
        <div className="flex justify-center md:justify-start space-x-2 mt-6">
          <span className="w-3 h-3 bg-white rounded-full"></span>
          <span className="w-3 h-3 bg-[#85002b] rounded-full"></span>
          <span className="w-3 h-3 bg-[#85002b] rounded-full"></span>
          <span className="w-3 h-3 bg-[#85002b] rounded-full"></span>
          <span className="w-3 h-3 bg-[#85002b] rounded-full"></span>
        </div>
      </div>

      {/* Right: Logos */}
      <div className="md:w-1/2 bg-[#7e0026] text-white flex flex-col justify-center items-center md:items-start py-16 px-6 md:px-12">
        <h3 className="text-xl md:text-2xl font-semibold mb-6">
          Rave reviews for Readeo's BookChat
        </h3>
        <div className="flex flex-col md:flex-row justify-center md:justify-start items-center gap-10 md:gap-12">
          <img
            src="/KIDS/add.png"
            alt="add"
            className="h-10 md:h-12 object-contain"
          />
          {/* Add more logos as needed */}
        </div>
      </div>
    </section>
  );
};



const SchoolSection1 = () => {
  return (
    <section className="bg-[#03194f] text-white py-16 px-6 md:px-20 lg:px-32 flex flex-col md:flex-row items-center gap-10">
      
      {/* Left Content */}
      <div className="md:w-1/2">
        <h1 className="text-3xl md:text-4xl font-bold mb-6">
          Introducing the Guest Reader Program
        </h1>
        <p className="text-white/90 mb-6 text-base md:text-lg">
          Our FREE program combines video chat technology with over 1,000 interactive, digitized books to help volunteers read to their child’s class anytime, from anywhere.
        </p>
        <p className="text-white font-semibold mb-6">FREE for Teachers & Volunteers</p>
        <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-6 rounded-md transition-colors">
          LEARN MORE
        </button>
      </div>

      {/* Right Content */}
      <div className="md:w-1/2 flex justify-center">
           <img src="/KIDS/lionvideo.png" alt="lionvideo" 
          className="w-full max-w-lg rounded-lg shadow-lg object-cover"
        />
      </div>
    </section>
  );
};



const SchoolSection3 = () => {
  const steps = [
    {
      id: 1,
      title: "Set up your FREE account",
      desc: "Sign up using the Teacher Code located on the Guest Reader Program flyer, or in the email from your child’s teacher.",
      img :"/KIDS/step1.png" ,
      label: "STEP 1",
    },
    {
      id: 2,
      title: "Choose a timeslot",
      desc: "Teachers set the schedule, you pick the available slot between your afternoon meetings — and the book you’d like to read! We’ll handle the rest.",
      img: "https://cdn-icons-png.flaticon.com/512/2920/2920256.png", // Calendar/Clock icon
      label: "STEP 2",
    },
    {
      id: 3,
      title: "Enjoy story time together!",
      desc: "While most volunteer sessions last about 10 minutes, you’ll have plenty of time to read, answer questions, and chat with the class!",
      img: "https://cdn-icons-png.flaticon.com/512/2921/2921822.png", // Book reading icon
      label: "STEP 3",
    },
  ];

  return (
    <section className="bg-white py-16 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <div className="grid gap-12 md:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.id}
              className="relative flex flex-col items-center text-center group"
            >
              {/* Step Label */}
              <div className="bg-[#031952] text-white font-bold px-6 py-2 rounded-b-md absolute -top-5">
                {step.label}
              </div>

              {/* Step Image */}
              <div className="mt-10 mb-6 w-[260px] h-[260px] flex items-center justify-center  relative">
                <div className="absolute -z-10 w-[240px] h-[240px] "></div>
                <img
                  src={step.img}
                  alt={step.title}
                  className="w-[240px] h-[240px] object-contain transition-transform duration-300 group-hover:scale-110"
                />
              </div>

              {/* Step Text */}
              <h3 className="text-[#031952] text-2xl font-extrabold mb-3">
                {step.title}
              </h3>
              <p className="text-gray-700 text-base leading-relaxed px-4">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};[#d9eaf7]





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
        to="/trial"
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
    <div className="bg-[#b8d3e7] p-6">
      {/* Title + Age Dropdown */}
      <div className="flex justify-between items-center mb-6">
        

        <select
          value={ageFilter}
          onChange={(e) => setAgeFilter(e.target.value)}
          className="border border-gray-400 p-2 rounded-md focus:outline-none"
        >
          <option>All Ages</option>
          <option>3-5 Years</option>
          <option>6-8 Years</option>
          <option>9-12 Years</option>
          <option>Teen</option>
        </select>
      </div>

      {/* 5 image per row grid */}
     <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
  {images.map((img, index) => (
    <Link to={`/brief/${index + 1}`} key={index}>
      <div className="w-full bg-white shadow-md overflow-hidden" style={{ height: '230px' }}>
        <img
          src={img}
          className="w-full h-full object-cover"
          alt={`Book ${index + 1}`}
        />
      </div>
    </Link>
  ))}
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

// Brief.jsx
// Brief.jsx
import React, { useState } from "react";
import { useParams } from "react-router-dom";

const TOTAL_BOOKS = 20;

const Brief = () => {
  const { id } = useParams();
  const [currentIndex, setCurrentIndex] = useState(Number(id) - 1); // start from URL id

  const books = Array.from({ length: TOTAL_BOOKS }, (_, i) => `/KIDS/book${i + 1}.jpg`);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : prev));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev < books.length - 1 ? prev + 1 : prev));
  };

  return (
    <div className="p-10 flex justify-center items-center relative">
      {/* Left Curve Button */}
      <button
        onClick={handlePrev}
        className="absolute left-0 h-32 w-16 bg-white border-4 border-blue-500 rounded-r-full flex items-center justify-center shadow-lg hover:bg-blue-100 disabled:opacity-50"
        disabled={currentIndex === 0}
      >
        &#8249; {/* optional left arrow inside */}
      </button>

      {/* Main Image */}
      <img
        src={books[currentIndex]}
        alt={`Book ${currentIndex + 1}`}
        className="w-96 h-96 object-cover"
      />

      {/* Right Curve Button */}
      <button
        onClick={handleNext}
        className="absolute right-0 h-32 w-16 bg-blue-500 rounded-l-full flex items-center justify-center text-white shadow-lg hover:bg-blue-600 disabled:opacity-50"
        disabled={currentIndex === books.length - 1}
      >
        &#8250; {/* optional right arrow inside */}
      </button>
    </div>
  );
};

export default Brief;




const PricingSection1 = () => {
  return (
    <div className="bg-[#a9dfed] min-h-screen flex justify-center items-center py-10 px-4">
      <div className="w-full max-w-5xl bg-white rounded-lg  overflow-hidden grid md:grid-cols-3">
        
        {/* Left Features Section */}
        <div className="bg-[#a9dfed] p-6 md:col-span-1 text-left space-y-6 text-black">
          <p className="font-medium">BookChat with the ones you love</p>
          <div>
            <p className="font-medium">Full Library access</p>
            <p className="text-sm text-gray-600">(over 1,000 books and counting!)</p>
          </div>
          <p className="font-medium flex items-center">
            Create customized bookshelves <span className="ml-2 text-xl font-bold">ℹ️</span>
          </p>
          <p className="font-medium flex items-center">
            Bookmarks <span className="ml-2 text-xl font-bold">ℹ️</span>
          </p>
          <div>
            <p className="font-medium flex items-center">
              Share Gold with 4 others <span className="ml-2 text-xl font-bold">ℹ️</span>
            </p>
            <p className="text-sm text-gray-600">(They'll have full Gold plan benefits)</p>
          </div>
        </div>

        {/* Free Plan */}
        <div className="p-6 text-center border-r">
          <h2 className="text-xl font-bold text-[#002060]">Free Plan</h2>
          <div className="mt-6 space-y-6">
            <p className="text-green-600 text-2xl font-bold">✔</p>
            <div>
              <p className="text-gray-800 font-medium">
                Limited <span className="text-sm">ℹ️</span>
              </p>
              <p className="text-sm text-gray-600">(5 books rotate monthly)</p>
            </div>
            <p className="text-red-600 text-2xl font-bold">✘</p>
            <p className="text-red-600 text-2xl font-bold">✘</p>
            <p className="text-red-600 text-2xl font-bold">✘</p>
          </div>
          <p className="mt-6 text-lg font-bold">FREE</p>
          <p className="text-gray-600">Forever</p>
          <Link
            to="/library"
            className="mt-6 inline-block border border-[#002060] text-[#002060] font-semibold px-6 py-3 rounded-md hover:bg-[#002060] hover:text-white transition"
          >
            STAY FREE
          </Link>
        </div>

        {/* Gold Plan */}
        <div className="p-6 text-center bg-white">
          <h2 className="text-xl font-bold text-[#002060]">Gold Family Plan</h2>
          <div className="mt-6 space-y-6">
            <p className="text-green-600 text-2xl font-bold">✔</p>
            <p className="text-green-600 text-2xl font-bold">✔</p>
            <p className="text-green-600 text-2xl font-bold">✔</p>
            <p className="text-green-600 text-2xl font-bold">✔</p>
            <p className="text-green-600 text-2xl font-bold">✔</p>
          </div>
          <div className="mt-6">
            <p className="text-lg font-semibold">$14.99/monthly</p>
            <p className="font-bold">$99.99/annually</p>
          </div>
          <button className="mt-6 bg-orange-500 text-white font-semibold px-6 py-3 rounded-md hover:bg-orange-600 transition">
            FAMILY GOLD
          </button>
        </div>
      </div>
    </div>
  );
};



import React, { useState } from "react";

const LoginPage = () => {
  const [hovered, setHovered] = useState(false);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#a9dfed] px-4">
      {/* Social Buttons */}
      <div className="w-full max-w-md flex flex-col gap-4 mb-6">
        <button className="flex items-center justify-center gap-3 w-full bg-white text-black py-3 rounded-full font-semibold shadow hover:bg-gray-100 transition">
          <img src="/path-to-google-logo.png" alt="Google" className="w-6 h-6" />
          CONTINUE WITH GOOGLE
        </button>

        <button className="flex items-center justify-center gap-3 w-full bg-black text-white py-3 rounded-full font-semibold shadow hover:bg-gray-900 transition">
          <img src="/path-to-apple-logo.png" alt="Apple" className="w-6 h-6" />
          CONTINUE WITH APPLE
        </button>
      </div>

      {/* Divider */}
      <div className="flex items-center gap-2 w-full max-w-md text-gray-500 mb-6">
        <hr className="flex-grow border-t border-blue-300" />
        <span>or</span>
        <hr className="flex-grow border-t border-blue-300" />
      </div>

      {/* Email & Password */}
      <div className="flex flex-col w-full max-w-md gap-4 mb-6">
        <input
          type="email"
          placeholder="Email"
          className="w-full py-3 px-4 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full py-3 px-4 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      {/* Start Reading Button */}
      <button
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className={`w-full max-w-md py-3 rounded-md font-semibold transition-colors ${
          hovered ? "bg-orange-500 text-white" : "bg-orange-400 text-white"
        }`}
      >
        {hovered ? "Get Started for Free" : "START READING"}
      </button>

      {/* Footer Links */}
      <div className="flex flex-col items-center gap-2 text-center text-gray-800 mt-6 max-w-md">
        <p>
          By continuing, you agree to our{" "}
          <span className="underline font-semibold">Terms of service</span> and{" "}
          <span className="underline font-semibold">Privacy policy</span>
        </p>
        <p>
          Need help Logging in? <span className="font-semibold underline cursor-pointer">Click here</span>
        </p>
        <p>
          New to KidsReading? <span className="font-semibold underline cursor-pointer">SIGN UP</span>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;



import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // 👈 for redirect

const LoginPage = () => {
  const navigate = useNavigate();
  const [isSignUp, setIsSignUp] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    const newErrors = {};
    if (isSignUp && !formData.firstName.trim()) newErrors.firstName = "First name is required";
    if (isSignUp && !formData.lastName.trim()) newErrors.lastName = "Last name is required";
    if (!formData.email.includes("@")) newErrors.email = "Enter a valid email";
    if (formData.password.length < 6) newErrors.password = "Password must be at least 6 characters";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      // ✅ redirect to library page after validation success
      navigate("/library");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#a9dfed] px-4">
      {/* Social Buttons */}
      <div className="w-full max-w-md flex flex-col gap-4 mb-6">
        <button className="flex items-center justify-center gap-3 w-full bg-white text-lg text-black py-3 rounded-full font-bold shadow  transition tracking-wider">
          <img src="/KIDS/google.png" alt="Google" className="w-6 h-6" />
          SIGNUP WITH GOOGLE
        </button>
        <button className="flex items-center justify-center gap-3 w-full bg-black text-lg text-white py-3 rounded-full font-semibold shadow tracking_wider transition">
          <img src="/KIDS/apple.png" alt="Apple" className="w-6 h-6" />
          CONTINUE WITH APPLE
        </button>
      </div>

      {/* Divider */}
      <div className="flex items-center gap-2 w-full max-w-md text-gray-500 mb-6">
        <hr className="flex-grow border-t border-blue-300" />
        <span>or</span>
        <hr className="flex-grow border-t border-blue-300" />
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="flex flex-col w-full max-w-md gap-4 mb-6">
        {isSignUp && (
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <input
                type="text"
                name="firstName"
                placeholder="First Name"
                value={formData.firstName}
                onChange={handleChange}
                className="w-full py-3 px-4 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              {errors.firstName && <p className="text-red-500 text-sm mt-1">{errors.firstName}</p>}
            </div>
            <div className="flex-1">
              <input
                type="text"
                name="lastName"
                placeholder="Last Name"
                value={formData.lastName}
                onChange={handleChange}
                className="w-full py-3 px-4 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              {errors.lastName && <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>}
            </div>
          </div>
        )}

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="w-full py-3 px-4 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          className="w-full py-3 px-4 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}

 <div className="flex justify-center items-center w-full">
  <button
    type="submit"
    onMouseEnter={() => setHovered(true)}
    onMouseLeave={() => setHovered(false)}
    className={`px-10 py-3 rounded-md font-semibold text-lg transition-all duration-300 ${
      hovered ? "bg-orange-500 text-white" : "bg-[#F47C26] text-white"
    }`}
          {hovered
            ? isSignUp
              ? "GET STARTED FOR FREE"
              : "GET STARTED FOR FREE"
            : isSignUp
            ? "GET STARTED"
            : "START READING"}
        </button>
      </form>
</div>
      {/* Footer Links */}
      <div className="flex flex-col items-center gap-2 text-center text-gray-800 mt-4 max-w-md">
        <p className="text-sm">
          By continuing, you agree to our{" "}
          <span className="underline font-semibold cursor-pointer">
            Terms of service
          </span>{" "}
          and{" "}
          <span className="underline font-semibold cursor-pointer">
            Privacy policy
          </span>
        </p>

        {isSignUp ? (
          <p className="text-sm">
            Already have a KidsReading account?{" "}
            <span
              onClick={() => setIsSignUp(false)}
              className="font-semibold underline cursor-pointer"
            >
              Log In Here
            </span>
          </p>
        ) : (
          <p className="text-sm">
            New to KidsReading?{" "}
            <span
              onClick={() => setIsSignUp(true)}
              className="font-semibold underline cursor-pointer"
            >
              Sign Up
            </span>
          </p>
        )}
      </div>
    </div>
  );
};

export default LoginPage;


function StorySection() {
  return (
    <div className="bg-white w-full flex flex-col md:flex-row items-center justify-center py-12 min-h-screen">
      {/* Left: Story Text */}
      <div className="md:w-2/3 w-full px-8 md:pr-16 mb-10 md:mb-0">
        <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
          This is how our story begins
        </h2>
        <p className="text-base md:text-lg text-gray-700 mb-3">
          In 2010, Readeo founder Coby Neuenschwander and his family moved
          1,500 miles away—and quickly realized video calls alone weren't enough
          to keep his son and son's grandparents connected.
        </p>
        <p className="text-base md:text-lg text-gray-700">
          To bridge the distance, Coby turned to the power of stories.
          Combining beautifully digitized books with video chat technology,
          Readeo launched later that year, and BookChat™ was patented in 2012.
          Since then, Readeo has been committed to fostering the joy of reading
          between loved ones—near and far.
        </p>
      </div>

      {/* Right: Video/Image with Play Circle */}
      <div className="md:w-2/3 w-full flex items-center justify-center relative px-8">
        <img
        src="/KIDS/about.png"
          alt="Story"
          className="rounded-lg w-full h-[16rem] md:h-[22rem] object-cover shadow-lg"
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <button className="group cursor-pointer">
            <span className="flex items-center justify-center w-28 h-28 bg-white/80 rounded-full border-4 border-white
                 transition-colors duration-300 group-hover:bg-orange-400">
              <svg
                width="48"
                height="48"
                viewBox="0 0 48 48"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <polygon
                  points="18,13 36,24 18,35"
                  fill="#fff"
                  className="group-hover:fill-orange-50"
                />
              </svg>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}



import React, { useState } from "react";
import { useParams } from "react-router-dom";

const books = [
  "/KIDS/image1.jpg",
  "/KIDS/image2.png",
  "/KIDS/image3.png",
  "/KIDS/image4.png",
  "/KIDS/image5.png"
];

const Brief = () => {
  const { id } = useParams();
  const initialIndex = id ? Number(id) - 1 : 0; // start from URL id or 0
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : prev));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev < books.length - 1 ? prev + 1 : prev));
  };

  return (
    <div className="relative flex justify-center items-center">
      {/* Left Circle Button */}
      <button
        onClick={handlePrev}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 h-20 w-20 bg-white border-4 border-blue-500 rounded-full flex items-center justify-center shadow-lg hover:bg-blue-100 disabled:opacity-50 text-5xl z-10"
        disabled={currentIndex === 0}
      >
        &#8249;
      </button>

      {/* Main Image full width */}
      <img
        src={books[currentIndex]}
        alt={`Book ${currentIndex + 1}`}
        className="w-full h-screen object-cover"
      />

      {/* Right Circle Button */}
      <button
        onClick={handleNext}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 h-20 w-20 bg-blue-500 rounded-full flex items-center justify-center text-white shadow-lg hover:bg-blue-600 disabled:opacity-50 text-5xl z-10"
        disabled={currentIndex === books.length - 1}
      >
        &#8250;
      </button>
    </div>
  );
};

export default Brief;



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
    <div className="relative bg-white min-h-screen">

      {/* Top Header Section (ONLY THIS PART BLUE) */}
      <div className="bg-[#03194f] w-full py-4 flex justify-end pr-10">
        <button
          onClick={() => navigate("/library")}
          className="bg-[#FF7A00] hover:bg-[#ff8b3a] text-white font-bold px-8 py-2 rounded-md"
        >
          EXIT
        </button>
      </div>

      {/* Carousel Wrapper */}
      <div className="relative flex justify-center items-center mt-6">

        {/* Left Arrow */}
        <button
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className="absolute left-6 top-1/2 transform -translate-y-1/2 
                     h-14 w-14 bg-white border-4 border-[#1E3A8A] 
                     rounded-full flex items-center justify-center shadow-lg 
                     hover:scale-110 transition disabled:opacity-40"
        >
          <span className="text-[#1E3A8A] text-4xl">&#8249;</span>
        </button>

        {/* Book Image */}
        <img
          src={books[currentIndex]}
          alt={`Book ${currentIndex + 1}`}
          className="w-[85%] h-[80vh] object-contain rounded-lg shadow-lg"
        />

        {/* Right Arrow */}
        <button
          onClick={handleNext}
          disabled={currentIndex === books.length - 1}
          className="absolute right-6 top-1/2 transform -translate-y-1/2 
                     h-14 w-14 bg-white border-4 border-[#1E3A8A] 
                     rounded-full flex items-center justify-center shadow-lg 
                     hover:scale-110 transition disabled:opacity-40"
        >
          <span className="text-[#1E3A8A] text-4xl">&#8250;</span>
        </button>
      </div>
    </div>
  );
};

export default Brief;





const LibrarySection2 = () => {
  const [ageFilter, setAgeFilter] = useState("All Ages");
  const images = Array.from({ length: 20 }, (_, i) => `/KIDS/book${i + 1}.jpg`);

  return (
    <div className="bg-[#b8d3e7] p-6 relative">
      {/* Age Dropdown in top-right corner */}
      <div className="absolute top-6 right-6">
        <select
          value={ageFilter}
          onChange={(e) => setAgeFilter(e.target.value)}
          className="bg-orange-500 text-white font-bold p-2 rounded-md focus:outline-none"
        >
          <option value="Age">Age</option>
          <option value="0-2">0-2 yrs</option>
          <option value="3-5">3-5 yrs</option>
          <option value="5-6">5-6 yrs</option>
          <option value="6-7">6-7 yrs</option>
        </select>
      </div>

      {/* Section Title */}
      <h2 className="text-xl md:text-2xl font-bold text-[#002060] text-center mb-6">
        Book Collections
      </h2>

      {/* Books grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {images.map((img, index) => (
          <Link to={`/Brief/${index + 1}`} key={index}>
            <div className="w-full bg-white shadow-md overflow-hidden" style={{ height: '230px' }}>
              <img
                src={img}
                className="w-full h-full object-cover"
                alt={`Book ${index + 1}`}
              />
            </div>
          </Link>
        ))}
      </div>

      {/* Centered Load More button */}
      <div className="w-full flex justify-center mt-6">
        <button className="bg-[#f47c26] hover:bg-orange-600 text-white font-semibold text-base md:text-lg py-3 px-10 rounded-md transition-colors duration-300">
          LOAD MORE
        </button>
      </div>
    </div>
  );
};


const LoginPage = () => {
  const navigate = useNavigate();
  const [isSignUp, setIsSignUp] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    const newErrors = {};
    if (isSignUp && !formData.firstName.trim())
      newErrors.firstName = "First name is required";
    if (isSignUp && !formData.lastName.trim())
      newErrors.lastName = "Last name is required";
    if (!formData.email.includes("@"))
      newErrors.email = "Enter a valid email";
    if (formData.password.length < 6)
      newErrors.password = "Password must be at least 6 characters";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      // ✅ redirect to library page after validation success
      navigate("/library");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#a9dfed] px-4">
      {/* Social Buttons */}
      <div className="w-full max-w-md flex flex-col gap-4 mb-6">
        <button className="flex items-center justify-center gap-3 w-full bg-white text-lg text-black py-3 rounded-full font-bold shadow transition tracking-wider hover:bg-gray-100">
          <img src="/KIDS/google.png" alt="Google" className="w-6 h-6" />
          SIGN UP WITH GOOGLE
        </button>
        <button className="flex items-center justify-center gap-3 w-full bg-black text-lg text-white py-3 rounded-full font-semibold shadow tracking-wider transition hover:bg-gray-900">
          <img src="/KIDS/apple.png" alt="Apple" className="w-6 h-6" />
          CONTINUE WITH APPLE
        </button>
      </div>

      {/* Divider */}
      <div className="flex items-center gap-2 w-full max-w-md text-gray-500 mb-6">
        <hr className="flex-grow border-t border-blue-300" />
        <span>or</span>
        <hr className="flex-grow border-t border-blue-300" />
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="flex flex-col w-full max-w-md gap-4 mb-6"
      >
        {isSignUp && (
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <input
                type="text"
                name="firstName"
                placeholder="First Name"
                value={formData.firstName}
                onChange={handleChange}
                className="w-full py-3 px-4 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              {errors.firstName && (
                <p className="text-red-500 text-sm mt-1">{errors.firstName}</p>
              )}
            </div>
            <div className="flex-1">
              <input
                type="text"
                name="lastName"
                placeholder="Last Name"
                value={formData.lastName}
                onChange={handleChange}
                className="w-full py-3 px-4 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              {errors.lastName && (
                <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>
              )}
            </div>
          </div>
        )}

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="w-full py-3 px-4 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          className="w-full py-3 px-4 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        {errors.password && (
          <p className="text-red-500 text-sm">{errors.password}</p>
        )}

        {/* Hover Button */}
<div className="flex justify-center items-center w-full mt-2">
  <button
    type="submit"
    onMouseEnter={() => setHovered(true)}
    onMouseLeave={() => setHovered(false)}
    className={`px-10 py-3 rounded-md font-semibold text-lg transition-colors duration-300 ${
      hovered ? "bg-orange-500 text-white" : "bg-[#F47C26] text-white"
    }`}
  >
    {hovered
      ? "GET STARTED FOR FREE"
      : isSignUp
      ? "GET STARTED"
      : "START READING"}
  </button>
</div>

      </form>

      {/* Footer Links */}
      <div className="flex flex-col items-center gap-2 text-center text-gray-800 mt-4 max-w-md">
        <p className="text-xl">
          By continuing, you agree to our{" "}
          <span className="underline font-semibold cursor-pointer">
            Terms of service
          </span>{" "}
          and{" "}
          <span className="underline font-semibold cursor-pointer">
            Privacy policy
          </span>
        </p>

        {isSignUp ? (
          <p className="text-xl">
            Already have a KidsReading account?{" "}
            <span
              onClick={() => setIsSignUp(false)}
              className="font-semibold underline cursor-pointer"
            >
              Log In Here
            </span>
          </p>
        ) : (
          <p className="text-xl">
            New to KidsReading?{" "}
            <span
              onClick={() => setIsSignUp(true)}
              className="font-semibold underline cursor-pointer"
            >
              Sign Up
            </span>
          </p>
        )}
      </div>
    </div>
  );
};

export default LoginPage;





const PricingSection1 = () => {
  return (
    <div className="bg-[#a9dfed] min-h-screen flex justify-center items-center py-10 px-4">
      {/* Main Container */}
      <div className="w-full max-w-6xl bg rounded-lg  p-10 grid md:grid-cols-3 gap-10">
        
        {/* Left Features Section */}
        <div className="bg-[#a9dfed] p-8 rounded-lg text-left space-y-6 text-black">
          <p className="font-semibold text-lg md:text-xl">
            BookChat with the ones you love
          </p>

          <div>
            <p className="font-semibold text-lg md:text-xl">Full Library access</p>
            <p className="text-sm text-gray-700">(over 1,000 books and counting!)</p>
          </div>

          <p className="font-semibold flex items-center text-lg md:text-xl">
            Create customized bookshelves <span className="ml-2 text-2xl font-bold">ℹ️</span>
          </p>

          <p className="font-semibold flex items-center text-lg md:text-xl">
            Bookmarks <span className="ml-2 text-2xl font-bold">ℹ️</span>
          </p>

          <div>
            <p className="font-semibold flex items-center text-lg md:text-xl">
              Share Gold with 4 others <span className="ml-2 text-2xl font-bold">ℹ️</span>
            </p>
            <p className="text-sm text-gray-700">(They'll have full Gold plan benefits)</p>
          </div>
        </div>

        {/* Free Plan Section */}
        <div className="flex flex-col items-center">
          {/* Heading Outside */}
          <h2 className="text-2xl font-bold text-[#002060] mb-4">Free Plan</h2>
          
          {/* Box */}
          <div className="bg-white border border-gray-200 rounded-lg shadow p-8 text-center w-full">
            <div className="mt-4 space-y-8">
              <p className="text-green-600 font-extrabold text-5xl">✓</p>

              <div>
                <p className="text-gray-800 font-medium text-lg">
                  Limited <span className="text-base">ℹ️</span>
                </p>
                <p className="text-sm text-gray-600">(5 books rotate monthly)</p>
              </div>

              <p className="text-red-600 font-extrabold text-5xl">✗</p>
              <p className="text-red-600 font-extrabold text-5xl">✗</p>
              <p className="text-red-600 font-extrabold text-5xl">✗</p>
            </div>

            <p className="mt-8 text-lg font-bold">FREE</p>
            <p className="text-gray-600">Forever</p>

            <Link
              to="/library"
              className="mt-6 inline-block border border-[#002060] text-[#002060] font-semibold px-8 py-3 rounded-md hover:bg-[#002060] hover:text-white transition"
            >
              STAY FREE
            </Link>
          </div>
        </div>

        {/* Gold Family Plan Section */}
        <div className="flex flex-col items-center">
          {/* Heading Outside */}
          <h2 className="text-2xl font-bold text-[#002060] mb-4">Gold Family Plan</h2>

          {/* Box */}
          <div className="bg-white border border-gray-200 rounded-lg shadow p-8 text-center w-full">
            <div className="mt-4 space-y-6">
              {[...Array(5)].map((_, i) => (
                <p
                  key={i}
                  className="text-green-600 font-extrabold text-5xl"
                >
                  ✓
                </p>
              ))}
            </div>

            <div className="mt-8">
              <p className="text-lg font-semibold">$14.99/monthly</p>
              <p className="font-bold">$99.99/annually</p>
            </div>

            <button className="mt-6 bg-orange-500 text-white font-semibold px-8 py-3 rounded-md hover:bg-orange-600 transition">
              FAMILY GOLD
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

// ✅ Free Trial Section
const FreeTrial = () => {
  return (
    <section className="flex flex-col items-center justify-center text-center bg-white py-20 px-4 md:px-8 lg:px-16 w-full">
      <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-3xl font-bold text-[#1f3b82] mb-4">
        Start Your Free Trial Now!
      </h2>
      <p className="text-base sm:text-lg md:text-xl text-gray-700 max-w-2xl">
        Sign up now to claim your FREE 7-day trial of KidsReading Gold!
      </p>
    </section>
  );
};

// ✅ Login Page
const LoginPage = () => {
  const navigate = useNavigate();
  const [isSignUp, setIsSignUp] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    const newErrors = {};
    if (isSignUp && !formData.firstName.trim())
      newErrors.firstName = "First name is required";
    if (isSignUp && !formData.lastName.trim())
      newErrors.lastName = "Last name is required";
    if (!formData.email.includes("@")) newErrors.email = "Enter a valid email";
    if (formData.password.length < 6)
      newErrors.password = "Password must be at least 6 characters";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) navigate("/library");
  };

  return (
    <div className="flex flex-col items-center justify-center bg-white min-h-screen">
      {/* ✅ Free Trial Section at Top */}
      <FreeTrial />

      {/* ✅ Login / Signup Section 
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#a9dfed] px-4 w-full">
        {/* Social Buttons 
        <div className="w-full max-w-md flex flex-col gap-4 mb-6">
          <button className="flex items-center justify-center gap-3 w-full bg-white text-lg text-black py-3 rounded-full font-bold shadow transition tracking-wider hover:bg-gray-100">
            <img src="/KIDS/google.png" alt="Google" className="w-6 h-6" />
            SIGN UP WITH GOOGLE
          </button>
          <button className="flex items-center justify-center gap-3 w-full bg-black text-lg text-white py-3 rounded-full font-semibold shadow tracking-wider transition hover:bg-gray-900">
            <img src="/KIDS/apple.png" alt="Apple" className="w-6 h-6" />
            CONTINUE WITH APPLE
          </button>
        </div>*/}

      <div className="min-h-screen flex flex-col items-center justify-center bg-[#a9dfed] px-4 w-full mt-8 sm:mt-0"></div>
  {/* Social Buttons */}
  <div className="w-full max-w-md flex flex-col gap-4 mb-6">
    <button className="flex items-center justify-center gap-3 w-full bg-white text-lg text-black py-3 rounded-full font-bold shadow transition tracking-wider hover:bg-gray-100">
      <img src="/KIDS/google.png" alt="Google" className="w-6 h-6" />
      SIGN UP WITH GOOGLE
    </button>
    <button className="flex items-center justify-center gap-3 w-full bg-black text-lg text-white py-3 rounded-full font-semibold shadow tracking-wider transition hover:bg-gray-900">
      <img src="/KIDS/apple.png" alt="Apple" className="w-6 h-6" />
      CONTINUE WITH APPLE
    </button>
  </div>


        {/* Divider */}
        <div className="flex items-center gap-2 w-full max-w-md text-gray-500 mb-6">
          <hr className="flex-grow border-t border-blue-300" />
          <span>or</span>
          <hr className="flex-grow border-t border-blue-300" />
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col w-full max-w-md gap-4 mb-6"
        >
          {isSignUp && (
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <input
                  type="text"
                  name="firstName"
                  placeholder="First Name"
                  value={formData.firstName}
                  onChange={handleChange}
                  className="w-full py-3 px-4 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
                {errors.firstName && (
                  <p className="text-red-500 text-sm mt-1">{errors.firstName}</p>
                )}
              </div>
              <div className="flex-1">
                <input
                  type="text"
                  name="lastName"
                  placeholder="Last Name"
                  value={formData.lastName}
                  onChange={handleChange}
                  className="w-full py-3 px-4 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
                {errors.lastName && (
                  <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>
                )}
              </div>
            </div>
          )}

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full py-3 px-4 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          {errors.email && (
            <p className="text-red-500 text-sm">{errors.email}</p>
          )}

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="w-full py-3 px-4 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          {errors.password && (
            <p className="text-red-500 text-sm">{errors.password}</p>
          )}

          {/* Hover Button */}
          <div className="flex justify-center items-center w-full mt-2">
            <button
              type="submit"
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
              className={`px-10 py-3 rounded-md font-semibold text-lg transition-colors duration-300 ${
                hovered ? "bg-orange-500 text-white" : "bg-[#F47C26] text-white"
              }`}
            >
              {hovered
                ? "GET STARTED FOR FREE"
                : isSignUp
                ? "GET STARTED"
                : "START READING"}
            </button>
          </div>
        </form>

        {/* Footer Links */}
        <div className="flex flex-col items-center gap-2 text-center text-gray-800 mt-4 max-w-md">
          <p className="text-xl">
            By continuing, you agree to our{" "}
            <span className="underline font-semibold cursor-pointer">
              Terms of service
            </span>{" "}
            and{" "}
            <span className="underline font-semibold cursor-pointer">
              Privacy policy
            </span>
          </p>

          {isSignUp ? (
            <p className="text-xl">
              Already have a KidsReading account?{" "}
              <span
                onClick={() => setIsSignUp(false)}
                className="font-semibold underline cursor-pointer"
              >
                Log In Here
              </span>
            </p>
          ) : (
            <p className="text-xl">
              New to KidsReading?{" "}
              <span
                onClick={() => setIsSignUp(true)}
                className="font-semibold underline cursor-pointer"
              >
                Sign Up
              </span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default LoginPage;



function Storytime() {
  return (
    <section className="flex flex-col lg:flex-row items-center justify-center w-full min-h-screen bg-white">
      {/* Left: Text */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-6 py-16 lg:py-0 lg:pl-24">
        <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-6 leading-tight">
          Turn screen time into storytime
        </h2>
        <p className="text-lg md:text-xl text-neutral-700 font-medium max-w-xl">
          BookChat lets either side of the video call flip through the pages of
          a picture book easily. This interactive experience captures kids’
          attention longer—which makes it no surprise that 90% of Readeo users
          prefer BookChat over other video chat services to connect with their
          loved ones.
        </p>
      </div>

      {/* Right: Image */}
      <div className="w-full lg:w-1/2 flex items-center justify-center">
        <img
          src="/KIDS/about.png"
          alt="Children using a tablet together"
          className="object-cover w-full h-62 sm:h-96 lg:h-screen max-h-[600px] lg:rounded-none"
        />
      </div>
    </section>
  );
}