"use client";

import { useState, useEffect } from "react";

const images = [
  "/images/wall-header/slide-1.png",
  "/images/wall-header/slide-2.png",
  "/images/wall-header/slide-3.png",
  "/images/wall-header/slide-4.png",
];

export function HeroCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000); // Cambia la imagen cada 5 segundos

    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <div className="absolute inset-0 z-0 bg-black">
        {images.map((src, index) => (
          <img
            key={src}
            src={src}
            alt={`Vantex Header Background ${index + 1}`}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${
              index === currentIndex ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>
      <div className="absolute inset-0 z-0 bg-black/20 mix-blend-overlay"></div>
    </>
  );
}
