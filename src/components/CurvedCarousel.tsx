import React from "react";

const images = [
  "/profile1.png",
  "/profile2.png",
  "/profile3.png",
  "/profile4.png",
  "/profile5.png",
  "/profile6.png",
  "/profile7.png",
 
];

const curveTransforms = [
  "rotate-12 translate-y-8 opacity-60",
  "rotate-6 translate-y-4 opacity-80",
  "rotate-2 translate-y-2 opacity-90",
  "translate-y-0 z-10",
  "-rotate-2 translate-y-2 opacity-90",
  "-rotate-6 translate-y-4 opacity-80",
  "-rotate-12 translate-y-8 opacity-60",
  
];

export default function CurvedCarousel() {
  return (
    <div className="relative mb-16">
      <div className="flex justify-center items-end space-x-2 md:space-x-4 perspective-1000">
        {images.map((imgSrc, index) => (
          <div key={index} className={`transform ${curveTransforms[index] || ""}`}>
            <div className="w-24 h-32 md:w-32 md:h-40 bg-white rounded-2xl shadow-xl overflow-hidden">
              <img
                src={imgSrc}
                alt={`profile ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
