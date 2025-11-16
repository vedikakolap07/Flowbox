import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="min-h-screen bg-gradient-to-br from-orange-50 via-pink-50 to-purple-50 py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto text-center">
        {/* Main Headline */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-4 leading-tight">
          Streamline Your Team,
          <br />
          <span className="text-black">Supercharge Your Workflow</span>
        </h1>
        
        {/* Sub-headline */}
        <p className="text-lg md:text-xl text-gray-600 mb-4 max-w-2xl mx-auto">
          All-in-one platform to plan, collaborate,
        </p>
        <p className="text-lg md:text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
          and deliver — faster and smarter.
        </p>
        
        {/* CTA Button */}
        <button className="bg-black text-white px-8 py-4 rounded-full hover:bg-gray-800 transition-all duration-300 flex items-center space-x-3 mx-auto mb-20 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
          <span className="text-lg font-medium">Get started for Free</span>
          <ArrowRight className="w-5 h-5" />
        </button>
        
        {/* Curved Profile Images Carousel */}
        <div className="relative mb-16">
          <div className="flex justify-center items-end space-x-2 md:space-x-4 perspective-1000">
            {/* Profile cards with curved arrangement */}
            <div className="transform rotate-12 translate-y-8 opacity-60">
              <div className="w-24 h-32 md:w-32 md:h-40 bg-gradient-to-br from-purple-200 to-purple-300 rounded-2xl shadow-xl overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-purple-400 to-purple-500 flex items-center justify-center">
                  <div className="w-16 h-16 md:w-20 md:h-20 bg-white/20 rounded-full"></div>
                </div>
              </div>
            </div>
            
            <div className="transform rotate-6 translate-y-4 opacity-80">
              <div className="w-28 h-36 md:w-36 md:h-44 bg-gradient-to-br from-gray-600 to-gray-700 rounded-2xl shadow-xl overflow-hidden">
                <div className="w-full h-full flex items-center justify-center">
                  <div className="w-16 h-16 md:w-20 md:h-20 bg-white/20 rounded-full"></div>
                </div>
              </div>
            </div>
            
            <div className="transform rotate-2 translate-y-2 opacity-90">
              <div className="w-32 h-40 md:w-40 md:h-48 bg-gradient-to-br from-gray-800 to-black rounded-2xl shadow-xl overflow-hidden">
                <div className="w-full h-full flex items-center justify-center">
                  <div className="w-16 h-16 md:w-20 md:h-20 bg-white/20 rounded-full"></div>
                </div>
              </div>
            </div>
            
            <div className="transform translate-y-0 z-10">
              <div className="w-36 h-44 md:w-44 md:h-52 bg-gradient-to-br from-teal-400 to-teal-500 rounded-2xl shadow-2xl overflow-hidden ring-4 ring-white">
                <div className="w-full h-full flex items-center justify-center">
                  <div className="w-18 h-18 md:w-22 md:h-22 bg-white/20 rounded-full"></div>
                </div>
              </div>
            </div>
            
            <div className="transform -rotate-2 translate-y-2 opacity-90">
              <div className="w-32 h-40 md:w-40 md:h-48 bg-gradient-to-br from-pink-400 to-pink-500 rounded-2xl shadow-xl overflow-hidden">
                <div className="w-full h-full flex items-center justify-center">
                  <div className="w-16 h-16 md:w-20 md:h-20 bg-white/20 rounded-full"></div>
                </div>
              </div>
            </div>
            
            <div className="transform -rotate-6 translate-y-4 opacity-80">
              <div className="w-28 h-36 md:w-36 md:h-44 bg-gradient-to-br from-gray-600 to-gray-700 rounded-2xl shadow-xl overflow-hidden">
                <div className="w-full h-full flex items-center justify-center">
                  <div className="w-16 h-16 md:w-20 md:h-20 bg-white/20 rounded-full"></div>
                </div>
              </div>
            </div>
            
            <div className="transform -rotate-12 translate-y-8 opacity-60">
              <div className="w-24 h-32 md:w-32 md:h-40 bg-gradient-to-br from-purple-200 to-purple-300 rounded-2xl shadow-xl overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-orange-400 to-orange-500 flex items-center justify-center">
                  <div className="w-16 h-16 md:w-20 md:h-20 bg-white/20 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Feature Labels */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto mt-16">
          <div className="text-center">
            <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-2">
              Real-Time Collaboration
            </h3>
          </div>
          <div className="text-center">
            <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-2">
              Task & Project Tracking
            </h3>
          </div>
          <div className="text-center">
            <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-2">
              Performance Insights
            </h3>
          </div>
        </div>
      </div>
      
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-gradient-to-br from-purple-200/30 to-pink-200/30 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-gradient-to-br from-orange-200/30 to-yellow-200/30 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-teal-200/20 to-blue-200/20 rounded-full blur-3xl"></div>
      </div>
    </section>
  );
};

export default Hero;
