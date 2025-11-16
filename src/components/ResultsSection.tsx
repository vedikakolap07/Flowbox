import React from 'react';

const ResultsSection = () => {
  const results = [
    {
      title: "+85% Team Productivity",
      description: "Teams using Flowblox see dramatic improvements in productivity and efficiency.",
      bgColor: "bg-[#E4DBCC]",
      textColor: "text-gray-900"
    },
    {
      title: "12h Saved Weekly",
      description: "Automation and streamlined workflows save teams valuable time every week.",
      bgColor: "bg-white",
      textColor: "text-white", // Will use white text for contrast
      img: "/img3.png"
    },
    {
      title: "25,000+ Users Worldwide",
      description: "Join thousands of teams already working smarter with our platform.",
      bgColor: "bg-[#BCAC93]",
      textColor: "text-gray-900"
    }
  ];

  return (
    <section className="bg-custom-bg">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20 md:mb-20">
        
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-10">
            Proven Results, Real Impact
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            See how teams around the world are working faster, communicating better, and getting more done with our all-in-one management platform.
          </p>
        </div>

        {/* Results Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {results.map((result, index) => (
            <div
              key={index}
              className={`${result.bgColor} p-8 rounded-2xl shadow-sm h-80 relative overflow-hidden flex flex-col justify-end ${index === 1 ? "text-white" : result.textColor}`}
            >
              {index === 1 && (
                <>
                  <img
                    src={result.img}
                    alt="Result"
                    className="absolute inset-0 w-full h-full object-cover opacity-80 z-0"
                  />
                  <div className="absolute inset-0 bg-black/30 z-0" />
                </>
              )}
              <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-3">{result.title}</h3>
                <p className="text-gray-600 md:text-gray-100">{result.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ResultsSection; 