import React from 'react';
import { ArrowRight } from 'lucide-react';
import CurvedCarousel from './CurvedCarousel';

const Hero = () => {
  const profiles = [
    {
      name: "Real-Time Collaboration",
      description: "Work together seamlessly with instant updates and live editing capabilities. Keep everyone connected with messaging, file sharing, and live updates that sync across all devices."
    },
    {
      name: "Task & Project Tracking",
      description: "Keep track of all your projects and tasks in one centralized location. Assign tasks, set deadlines, and visualize progress with boards, lists, and calendars."
    },
    {
      name: "Performance Insights",
      description: "Get detailed analytics and insights to optimize your team's performance. Make smarter decisions with analytics on productivity trends, bottlenecks, and team workload balance."
    }
  ];

  return (
    <section className="bg-[#fef8ee] py-20 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto text-center">
        {/* Main Heading */}
        <h1 className="text-4xl md:text-6xl font-serif font-medium text-gray-900 leading-tight mb-4">
          Streamline Your Team,
          <br />
          <span className="font-bold text-gray-900">Supercharge Your Workflow</span>
        </h1>

        {/* Subheading */}
        <p className="text-lg text-gray-700 mb-8 max-w-2xl mx-auto">
          All-in-one platform to plan, collaborate, and deliver — faster and smarter.
        </p>
        {/* CTA Button */}
        <button className="bg-gray-900 text-white px-6 py-2 rounded-lg hover:bg-gray-800 transition-colors flex items-center space-x-2 mx-auto mb-16">
          <span className="text-lg font-semibold">Get started for free</span>
          <ArrowRight className="w-5 h-5" />
        </button>
        {/* Profile Images Carousel */}
        <div className="relative mb-16">
          <CurvedCarousel />
        </div>
        {/* Feature Descriptions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {profiles.map((profile, index) => (
            <div key={index} className="text-center">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {profile.name}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {profile.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero; 