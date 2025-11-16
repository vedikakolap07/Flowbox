import React from 'react';

const EverythingSection = () => {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-custom-bg">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Everything Your Team Needs to Work Smarter
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            From task tracking to real-time chat, our features are built to keep your team connected, organized, and moving forward — together.
          </p>
        </div>
        {/* Masonry-like grid */}
        <div className="grid grid-cols-4 gap-6 w-full max-w-7xl mx-auto">
          {/* Built-In Team Chat (Image Card) */}
          <div className="col-span-3 md:col-span-3 rounded-2xl overflow-hidden relative bg-black flex items-end">
            <img
              src="/imag1.png"
              alt="Team Chat"
              className="absolute inset-0 w-full h-full object-cover opacity-80"
            />
            <div className="relative p-6 text-white z-10">
              <h3 className="text-lg font-semibold mb-1">Built-In Team Chat</h3>
              <p className="text-sm">Message, share files, and collaborate instantly with your team.</p>
            </div>
          </div>
          {/* Task Assignment (Colored Card, No Image) */}
          <div className="col-span-1 md:col-span-1 h-64 rounded-2xl overflow-hidden relative flex items-end" style={{ backgroundColor: '#E4DBCC' }}>
            <div className="relative p-6 text-gray-900 z-10">
              <h3 className="text-lg font-semibold mb-1">Task Assignment</h3>
              <p className="text-sm">Easily create, assign, and track tasks for everyone.</p>
            </div>
          </div>
          {/* Real-Time Scheduling (Solid Color Card) */}
          <div className="col-span-2 md:col-span-1 h-64 rounded-2xl flex flex-col justify-end p-6" style={{ backgroundColor: '#BCAC93' }}>
            <h3 className="text-lg font-semibold mb-1 text-gray-900">Real-Time Scheduling</h3>
            <p className="text-sm text-gray-700">Plan your meetings and sync with your team’s calendars.</p>
          </div>
          {/* Progress Tracking (Image Card) */}
          <div className="col-span-3 md:col-span-3 h-64 rounded-2xl overflow-hidden relative bg-green-100 flex items-end">
            <img
              src="/img2.png"
              alt="Progress Tracking"
              className="absolute inset-0 w-full h-full object-cover opacity-80"
            />
            <div className="relative p-6 text-white z-10">
              <h3 className="text-lg font-semibold mb-1">Progress Tracking</h3>
              <p className="text-sm">Visualize team performance with dashboards that highlight what’s done and what’s next.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EverythingSection; 