import React from "react";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center pt-[90px] px-6">
      {/* Container */}
      <div className="max-w-6xl mx-auto text-center">

        {/* Heading */}
        <h1 className="text-base sm:text-lg md:text-xl font-medium leading-relaxed mb-6">
  Agentic AI that thinks qualitatively  measures quantitatively,
 
  <br />
  and delivers insights that matter for startup business enterprises.
  
</h1>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 mt-6">
          <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
            Explore Services
          </button>

          <button className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-100 transition">
            How it works
          </button>
        </div>

      </div>
    </section>
  );
};

export default Hero;