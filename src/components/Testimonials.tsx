import React from 'react';

const Testimonials = () => {
  const testimonials = [
    
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-custom-bg">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Loved by Teams Around the World
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join thousands of satisfied teams who have transformed their workflow with Flowblox.
          </p>
        </div>

        {/* Testimonials with Profile Images */}
        <div className="relative">
          {/* Profile Images Row */}
         

          {/* Central Phone Mockup */}
          <div className="flex justify-center mb-12">
            <div className="relative">
              <div className="w-48 h-72 bg-white rounded-3xl shadow-2xl flex items-center justify-center border-8 border-gray-200">
                <div className="w-36 h-56 bg-gray-100 rounded-2xl flex items-center justify-center">
                  <div className="text-center text-gray-400">
                    <div className="w-12 h-12 bg-gray-200 rounded-full mx-auto mb-2"></div>
                    <p className="text-xs">Mobile App</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Testimonial Quote */}
          <div className="text-center max-w-2xl mx-auto">
            <blockquote className="text-xl text-gray-600 italic mb-6">
              "Flowblox has completely transformed how our team collaborates. The real-time features and intuitive interface have made project management effortless."
            </blockquote>
            <p className="text-gray-900 font-semibold">- Sarah Chen, Product Manager at TechFlow Inc.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials; 