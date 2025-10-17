// src/components/GuestReaderSection.jsx
import React from 'react';

const SchoolSection1 = () => {
  return (
    <section className="bg-[#03194f] text-white py-16 px-6 md:px-20 lg:px-32 flex flex-col md:flex-row items-center gap-10">
      
      {/* Left Content */}
      <div className="md:w-2/5">
        <h1 className="text-4xl md:text-5xl lg:text-5xl font-bold mb-6">
          Introducing the Guest Reader Program
        </h1>
        <p className="text-white/90 mb-6 text-base md:text-lg lg:text-lg tracking-wide">
          Our FREE program combines video chat technology with over 1,000 interactive, digitized books to help volunteers read to their child’s class anytime, from anywhere.
        </p>
        <p className="text-white mb-6 text-base md:text-lg lg:text-lg tracking-wide font-semibold">
          FREE for Teachers & Volunteers
        </p>
        <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-10 text-lg md:text-lg rounded-md transition-colors">
          LEARN MORE
        </button>
      </div>

      {/* Right Content */}
      <div className="md:w-3/5 flex justify-center">
  <img 
    src="/KIDS/lionvideo.png" 
    alt="lionvideo" 
    className="w-full md:w-[800px] lg:w-[1000px] h-[600px] md:h-[800px] lg:h-[500px] rounded-lg shadow-lg object-cover"
  />
</div>

    </section>
  );
};

const SchoolSection2 = () => {
  const cards = [
    {
      id: 1,
      title: "I’m a parent/guardian",
      desc: "wanting to share this program with my child's class",
      button: "SHARE DETAILS",
      img: "https://cdn-icons-png.flaticon.com/512/4140/4140048.png",
    },
    {
      id: 2,
      title: "I’m a teacher",
      desc: "excited to use this program in my classroom.",
      button: "LEARN MORE",
      img: "https://cdn-icons-png.flaticon.com/512/4140/4140047.png",
    },
    {
      id: 3,
      title: "I’m an administrator",
      desc: "seeking further information on behalf of my school or district.",
      button: "REACH OUT NOW",
      img: "https://cdn-icons-png.flaticon.com/512/4140/4140046.png",
    },
  ];

  return (
    <section className="bg-[#03194f] text-center py-16 px-6">
      {/* Section Heading */}
      <h2 className="text-white text-4xl sm:text-5xl lg:text-5xl font-extrabold mb-16 tracking-wide">
        How will you use the program?
      </h2>

      <div className="grid gap-8 md:grid-cols-3 max-w-6xl mx-auto">
        {cards.map((card) => (
          <div
            key={card.id}
            className="relative bg-white rounded-2xl shadow-lg pt-16 pb-8 px-6 flex flex-col items-start text-left"
          >
            {/* Circular Image */}
            <div className="absolute -top-12 left-1/2 transform -translate-x-1/2">
              <div className="bg-[#031952] p-2 rounded-full">
                <img
                  src={card.img}
                  alt={card.title}
                  className="w-24 h-24 rounded-full object-cover"
                />
              </div>
            </div>

            {/* Card Content */}
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mt-6 mb-4">
              {card.title}
            </h3>
            <p className="text-gray-700 mb-8 text-lg md:text-xl leading-relaxed">
              {card.desc}
            </p>

            {/* Centered Button */}
            <div className="w-full flex justify-center">
              <button className="bg-[#f47c26] hover:bg-orange-500 text-white font-semibold py-3 w-48 rounded-md transition">
                {card.button}
              </button>
            </div>
          </div>
        ))}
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
      img: "/KIDS/step1.png",
      label: "STEP 1",
    },
    {
      id: 2,
      title: "Choose a timeslot",
      desc: "Teachers set the schedule, you pick the available slot between your afternoon meetings — and the book you’d like to read! We’ll handle the rest.",
      img: "/KIDS/step2.png",
      label: "STEP 2",
    },
    {
      id: 3,
      title: "Enjoy story time together!",
      desc: "While most volunteer sessions last about 10 minutes, you’ll have plenty of time to read, answer questions, and chat with the class!",
      img: "/KIDS/step3.png",
      label: "STEP 3",
    },
  ];

  return (
    <section className="bg-white py-16 px-6">
      <div className="max-w-6xl mx-auto text-center">

        {/* Section Heading */}
        <h2 className="text-[#031952] text-3xl md:text-4xl font-semibold mb-12">
          Getting started is easy as 1-2-read!
        </h2>

        <div className="grid gap-12 md:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.id}
              className="relative flex flex-col items-center text-center"
            >
              {/* Step Label */}
              <div className="bg-[#031952] text-white font-bold px-6 py-2 absolute -top-5">
                {step.label}
              </div>

              {/* Step Image */}
              <div className="mt-10 mb-6 w-[380px] h-[380px] flex items-center justify-center">
                <img
                  src={step.img}
                  alt={step.title}
                  className="w-[370px] h-[370px] object-contain"
                />
              </div>

              {/* Step Text */}
              <h3 className="text-[#031952] text-2xl md:text-3xl lg:text-4xl font-bold leading-tight mb-2">
                {step.title}
              </h3>
              <p className="text-gray-700 text-sm md:text-base leading-snug px-4">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};










const SchoolPage = () => {
  return (
    <div>
      <SchoolSection1 />
      <SchoolSection2 />
      <SchoolSection3 />
    </div>
  );
};
export default SchoolPage;
