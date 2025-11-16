import React from 'react';

const FeaturesImageOverlay = () => {
  const features = [
    {
      tag: 'Stay Aligned, Always',
      title: 'Keep everyone on the same page',
      description: 'Shared goals, clear timelines, and transparent updates help your team move together with purpose.'
    },
    {
      tag: 'Boost Team Efficiency',
      title: 'Work faster, with less friction',
      description: 'Automate the busywork and streamline your workflow so your team can focus on what matters.'
    },
    {
      tag: 'Make Smarter Decisions',
      title: 'Insights you can act on',
      description: 'Real-time progress tracking and performance data help you lead with clarity and confidence.'
    }
  ];

  return (
    <section id="services" className="bg-[#fef8ee] py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto relative">
        {/* Main Image */}
        <div className="rounded-3xl overflow-hidden max-h-[500px]">
          <img
            src="/img5.png" // Replace with actual image path
            alt="Team working"
            className="w-full h-auto object-cover"
          />
        </div>

        {/* Overlapping Cards */}
        <div className="grid md:grid-cols-3 gap-6 absolute left-1/2 transform -translate-x-1/2 -bottom-10 w-[90%] md:w-full px-4">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="bg-green-50 p-6 rounded-2xl shadow-md"
            >
              <p className="text-sm text-green-700 font-semibold mb-1">
                {feature.tag}
              </p>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesImageOverlay;
