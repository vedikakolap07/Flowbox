import React from 'react';

const ContentGrid = () => {
  const gridItems = [
    
  ];

  const workflowFeatures = [
    "Project Management",
    "Remote Team Collaboration",
    "Performance Monitoring",
    "Creative Team Workflow"
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#8fa883]">
      <div className="max-w-7xl mx-auto">
        {/* Content Grid */}
        

        {/* Built for Every Team Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Built for Every Team, Ready for Any Workflow
            </h2>
            <p className="text-xl text-white mb-8">
              Whether you're managing projects, collaborating remotely, or monitoring performance, our platform adapts to your needs.
            </p>
            
            {/* Workflow Features */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {workflowFeatures.map((feature, index) => (
                <div key={index} className="bg-green-50 p-4 rounded-lg">
                  <span className="text-gray-900 font-medium">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Phone Mockup */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <div className="w-64 h-96 bg-white rounded-3xl shadow-2xl flex items-center justify-center border-8 border-gray-200">
                <div className="w-48 h-80 bg-gray-100 rounded-2xl flex items-center justify-center">
                  <div className="text-center text-gray-400">
                    <div className="w-16 h-16 bg-gray-200 rounded-full mx-auto mb-4"></div>
                    <p className="text-sm">App Interface</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContentGrid; 