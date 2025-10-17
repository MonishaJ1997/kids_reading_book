import React from "react";
import { Link } from "react-router-dom";

import { AiOutlineInfoCircle } from "react-icons/ai";
const FreeTrial = () => {
  return (
    <section className="flex flex-col items-center justify-center text-center bg-white py-20 px-4 md:px-8 lg:px-16 w-full">
      <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-4xl font-semibold text-[#1f3b82] mb-4">
        Enjoy (way) more with KidsReading Gold
      </h2>
      <p className="text-base sm:text-lg text-gray-700 whitespace-nowrap">
        Take advantage of our Gold Family Plan option to experience all the benefits KidsReading has to offer.
      </p>
    </section>
  );
};


const PricingSection1 = () => {
  return (
    <div className="bg-[#a9dfed] min-h-screen flex justify-center items-center py-10 px-4">
      {/* Main grid container for 3 columns */}
      <div className="w-full max-w-5xl grid md:grid-cols-3 gap-6 items-stretch">

        
        <div className="bg-[#a9dfed] p-6 rounded-lg text-left space-y-4 text-black h-full flex flex-col justify-between">
          <div className="space-y-4">
            <p className="text-base md:text-lg flex items-center">
              BookChat with the ones you love
            </p>

            <div>
              <p className="text-base md:text-lg flex items-center">
                Full Library access 
              </p>
              <p className="text-xs text-gray-700">(over 1,000 books and counting!)</p>
            </div>

            <p className="flex items-center text-base md:text-lg">
              Create customized bookshelves <AiOutlineInfoCircle className="ml-2 text-[#002060] text-lg" />
            </p>

            <p className="flex items-center text-base md:text-lg">
              Bookmarks <AiOutlineInfoCircle className="ml-2 text-[#002060] text-lg" />
            </p>

            <div>
              <p className="flex items-center text-base md:text-lg">
                Share Gold with 4 others <AiOutlineInfoCircle className="ml-2 text-[#002060] text-lg" />
              </p>
              <p className="text-xs text-gray-700">(They'll have full Gold plan benefits)</p>
            </div>
          </div>
        </div>
     


        {/* Free Plan Section */}
        <div className="flex flex-col items-center h-full">
          <h2 className="text-xl md:text-2xl font-bold text-[#002060] mb-3">Free Plan</h2>
          <div className="bg-white border border-gray-200 rounded-lg shadow p-6 text-center w-full max-w-[220px] flex flex-col justify-between h-full">
            <div className="mt-3 space-y-6">
              <p className="text-green-600 font-extrabold text-4xl">✓</p>

              <div>
                <p className="text-gray-800 font-medium text-base flex items-center justify-center">
                  Limited <AiOutlineInfoCircle className="ml-2 text-[#002060] text-base" />
                </p>
                <p className="text-xs text-gray-600">(5 books rotate monthly)</p>
              </div>

              <p className="text-red-600 font-extrabold text-4xl">✗</p>
              <p className="text-red-600 font-extrabold text-4xl">✗</p>
              <p className="text-red-600 font-extrabold text-4xl">✗</p>
            </div>

            <div className="mt-6">
              <p className="text-base font-bold">FREE</p>
              <p className="text-gray-600 text-sm">Forever</p>
            </div>

            <Link
              to="/library"
              className="mt-4 inline-block border border-[#a9dfed] text-[#03194f] font-semibold px-6 py-2 rounded-md   transition"
            >
              STAY FREE
            </Link>
          </div>
        </div>

        {/* Gold Family Plan Section */}
        <div className="flex flex-col items-center h-full">
          <h2 className="text-xl md:text-2xl font-bold text-[#002060] mb-3">Gold Family Plan</h2>
          <div className="bg-white border border-gray-200 rounded-lg shadow p-6 text-center w-full max-w-[220px] flex flex-col justify-between h-full">
            <div className="mt-3 space-y-4">
              {[...Array(5)].map((_, i) => (
                <p key={i} className="text-green-600 font-extrabold text-4xl">
                  ✓
                </p>
              ))}
            </div>

            <div className="mt-6">
              <p className="text-base font-semibold">$14.99/monthly</p>
              <p className="font-bold text-sm">$99.99/annually</p>
            </div>

            <button className="mt-4 bg-orange-500 text-white font-semibold px-6 py-2 rounded-md hover:bg-orange-600 transition">
              FAMILY GOLD
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};





/* ------------------ Section 2 ------------------ */
// GoldPlanPerks.jsx




const goldPerks = [
  {
    title: "Create Customized Bookshelves",
    description:
      "Keep your books organized and on display, using as many shelves as you like. Anyone on your Gold Family Plan can access them, too!",
    image: "/KIDS/pricing1.png",
  },
  {
    title: "Save Your Spot",
    description:
      "When bedtime cuts your BookChat short, bookmark that spot and jump back in later.",
    image: "/KIDS/pricing2.png",
  },
  {
    title: "Share Gold with Family",
    description:
      "Add up to 4 people on your Gold Family Plan. They’ll have the same full access to Readeo as you.",
    image: "/KIDS/pricing3.png",
  },
];

const GoldPlanPerks = () => {
  return (
    <div className="bg-[#0B2E5D] min-h-screen flex flex-col items-center px-4 py-12">
      {/* Section Title */}
      <h1 className="text-4xl md:text-5xl font-bold text-white mb-12 text-center">
        Gold Plan Perks
      </h1>

      {/* Cards */}
      <div className="flex flex-col md:flex-row justify-center items-stretch gap-10 w-full max-w-6xl">
        {goldPerks.map((perk, idx) => (
          <div
            key={idx}
            className="p-6 flex-1 flex flex-col items-center text-center  transition-transform duration-300"
          >
            {/* Image */}
            <img
              src={perk.image}
              alt={perk.title}
              className="w-40 h-50 object-cover mb-4" // Removed rounded & shadow
            />

            {/* Title */}
            <h2 className="text-2xl font-bold text-white mb-3">
              {perk.title}
            </h2>

            {/* Description */}
            <p className="text-white text-lg">{perk.description}</p>
          </div>
        ))}
      </div>

      {/* Button */}
      <div className="w-full flex justify-center mt-6">
        <button className="bg-[#f47c26] hover:bg-orange-500 text-white font-semibold text-base md:text-lg py-3 px-10 rounded-md transition-colors duration-300">
          GET STARTED FOR FREE
        </button>
      </div>
    </div>
  );
};




/* ------------------ FAQ Section ------------------ */
const FAQSection = () => {
  const faqs = [
    "What are the benefits of upgrading to a Gold Membership?",
    "What is the difference between a Gold Plan and a Gold Family Plan?",
    "How do I add/remove members to my Gold Family Plan?",
    "Can a Free Member BookChat with a Gold Member?",
    "Is there any sort of time limit or book restraint for reading sessions?",
    "Is a credit card required at signup if I’m signing up for a Free Membership?",
  ];

  return (
    <div className="w-full min-h-screen bg-[#a9dfed] flex flex-col items-center py-8 px-2">
      <h4 className="text-2xl md:text-3xl font-bold text-blue-900 mb-10 text-center">
  Frequently Asked Questions
</h4>


      <div className="w-full max-w-5xl flex flex-col">
        {faqs.map((faq, i) => (
          <div
            key={i}
            className="flex items-center bg-white py-2 px-3 shadow-sm border-b-2 border-sky-100 mb-2"
          >
            {/* Round + icon */}
            <span className="flex items-center justify-center w-12 h-12 bg-orange-400 rounded-full mr-3">
              <span className="text-white text-2xl font-bold">+</span>
            </span>

            {/* FAQ text */}
            <span className="text-lg md:text-lg font-bold text-gray-800">{faq}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ------------------ Main Page ------------------ */
const PricingPage = () => {
  return (
    <div>
      <FreeTrial />
      <PricingSection1 />
      <GoldPlanPerks />
      <FAQSection />
    </div>
  );
};

export default PricingPage;
