import React from "react";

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
          className="w-full h-[16rem] md:h-[22rem] object-cover shadow-lg"
        />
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
  );
}

 



function BookChatHero() {
  return (
    <div className="bg-[#a9dfed] flex flex-col lg:flex-row items-center justify-center py-12 lg:py-20 px-4 lg:px-24 min-h-screen">
      {/* ✅ Left: Single Image */}
      <div className="w-full lg:w-1/2 flex items-center justify-center mb-8 lg:mb-0">
        <img
          src="/KIDS/groupimage.png" // <-- replace with your one combined image
          alt="Book Collection"
          className=" w-4/5 lg:w-full object-cover"
        />
      </div>

      {/* Right: Text Content */}
      <div className="max-w-xl text-center lg:text-left lg:w-1/2">
        <h1
          className="text-2xl sm:text-4xl md:text-4xl font-bold tracking-tight text-blue-900 mb-6"
          
        >
          Thousands of books for the 
          whole family
        </h1>
        <p className="text-base sm:text-lg md:text-xl  text-zinc-700">
          BookChat gives families a way to spend quality time together, even
          when they’re apart. We are passionate about growing our library with
          high-quality books that educate, entertain, and encourage little ones
          to let their imaginations run wild.
        </p>
      </div>
    </div>
  );
}

function Storytime() {
  return (
    <section className="flex flex-col lg:flex-row items-center justify-center w-full bg-white mb-16">
      {/* Left: Text */}
      <div className="w-full lg:w-7/12 flex flex-col justify-center px-6 py-16 lg:py-0 lg:pl-24">
        <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-6 leading-tight">
          Turn screen time into storytime
        </h2>
        <p className="text-lg md:text-xl text-neutral-700 font-small max-w-xl">
          BookChat lets either side of the video call flip through the pages of
          a picture book easily. This interactive experience captures kids’ 
          attention longer—which makes it no surprise that 90% of Readeo users
          prefer BookChat over other video chat services to connect with their
          loved ones.
        </p>
      </div>

      {/* Right: Image */}
      <div className="w-full lg:w-5/12 flex items-center justify-center">
        <img
          src="/KIDS/about.png"
          alt="Children using a tablet together"
          className="object-cover w-full h-44 sm:h-60 lg:h-[420px] max-h-[420px] lg:rounded-none"
        />
      </div>
    </section>
  );
}




export default function AboutPage() {
  return (
    <div>
      <StorySection />
      <BookChatHero />
      <Storytime />
    </div>
  );
}
