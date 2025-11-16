import React from 'react';

const Features = () => {
  const leftFeatures = [
    {
      title: "Integrated Calendar",
      description: "Sync tasks and deadlines with your team’s calendar for clear, real-time planning."
    },
    {
      title: "File Sharing",
      description: "Easily upload, share, and manage files in one central, accessible space."
    },
    {
      title: "Project Boards",
      description: "Visualize your team’s workflow with customizable Kanban-style boards."
    }
  ];

  const rightFeatures = [
    {
      title: "Role-Based Permissions",
      description: "Control access and visibility. Easily assign responsibilities to keep your projects secure and organized."
    },
    {
      title: "Notes & Docs",
      description: "Create and collaborate on meeting notes, action items, and documentation all in one place."
    },
    {
      title: "Automated Updates",
      description: "Keep everyone informed with status updates and task progress — automatically."
    }
  ];

  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-custom-bg">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Features That Keep Teams Moving
          </h2>
          <p className="text-md text-gray-600 max-w-3xl mx-auto">
            From task tracking to real-time updates, every tool is designed to boost collaboration, clarity, and team productivity.
          </p>
        </div>

        {/* Central Image with Side Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-center">
          {/* Left Feature List */}
          <div className="space-y-8">
            {leftFeatures.map((feature, index) => (
              <div key={index}>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">{feature.title}</h3>
                <p className="text-sm text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>

          {/* Image */}
          <div className="flex justify-center">
            <img
              src="/img4.png"
              alt="Team Member"
              className="w-72 h-100 object-cover "
            />
          </div>

          {/* Right Feature List */}
          <div className="space-y-8">
            {rightFeatures.map((feature, index) => (
              <div key={index}>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">{feature.title}</h3>
                <p className="text-sm text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;