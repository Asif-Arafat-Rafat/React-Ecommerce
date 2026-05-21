import gsap from "gsap";
import { useRef, useEffect, useState } from "react";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa6";

export function Carousel() {
  const banners = [
    { 
      src: "src/assets/moon_lamp_wide.png", 
      title: "Moonlight", 
      subtitle: "A celestial masterpiece for your home." 
    },
    { 
      src: "src/assets/mountain_lamp.png", 
      title: "Alpine", 
      subtitle: "The warmth of the sun on a snowy peak." 
    },
    { 
      src: "src/assets/frozen_lamp.png", 
      title: "Arctic", 
      subtitle: "Crystal clear geometry for modern living." 
    }
  ];

  const containerRef = useRef(null);
  const textRefs = useRef([]);
  const imgRefs = useRef([]);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    // FIXED: Added force3D and ensured smooth pixel alignment
    gsap.to(containerRef.current, {
      x: `-${current * 100}%`,
      duration: 1.2,
      ease: "expo.inOut",
      force3D: true // Prevents flickering and sub-pixel gaps
    });

    const currentText = textRefs.current[current];
    if (currentText) {
      gsap.fromTo(currentText.querySelectorAll(".reveal"), 
        { y: 100, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 1, stagger: 0.1, delay: 0.4, ease: "expo.out" }
      );
    }

    imgRefs.current.forEach((img, i) => {
      if (i === current && img) {
        // Reduced initial scale slightly to prevent "bleeding" over edges
        gsap.fromTo(img, { scale: 1.2 }, { scale: 1, duration: 4, ease: "power2.out" });
      }
    });
  }, [current]);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % banners.length);
  const prevSlide = () => setCurrent((prev) => (prev === 0 ? banners.length - 1 : prev - 1));

  return (
    <section className="relative w-full h-screen overflow-hidden bg-black">
      
      {/* Navigation */}
      <div className="absolute inset-0 z-40 flex items-center justify-between px-10 pointer-events-none">
        <button onClick={prevSlide} className="pointer-events-auto group">
          <FaAngleLeft className="text-white/20 group-hover:text-amber-500 text-5xl transition-all duration-300" />
        </button>
        <button onClick={nextSlide} className="pointer-events-auto group">
          <FaAngleRight className="text-white/20 group-hover:text-amber-500 text-5xl transition-all duration-300" />
        </button>
      </div>

      {/* Main Container */}
      {/* FIXED: added h-full to the flex container */}
      <div ref={containerRef} className="flex h-full w-full will-change-transform">
        {banners.map((banner, index) => (
          <div key={index} className="relative w-full h-full flex-shrink-0 overflow-hidden">
            
            {/* Overlays */}
            <div className="absolute inset-0 bg-black/20 z-10" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40 z-10" />

            {/* FIXED: Replaced w-[100vw] with w-full and added will-change-transform */}
            <img 
              ref={el => imgRefs.current[index] = el}
              src={banner.src} 
              className="w-full h-full object-cover will-change-transform" 
              alt={banner.title} 
            />

            {/* Content */}
            <div 
              ref={el => textRefs.current[index] = el}
              className="absolute inset-0 z-20 flex flex-col justify-end p-12 md:p-24 lg:p-32"
            >
              <div className="max-w-4xl">
                <p className="reveal text-amber-500 font-bold tracking-[0.6em] uppercase text-xs mb-6">
                  Premium Collection
                </p>
                <h1 className="reveal text-7xl md:text-[10rem] font-black text-white leading-[0.85] tracking-tighter uppercase mb-8">
                  {banner.title}
                </h1>
                <p className="reveal text-white/50 text-lg md:text-2xl max-w-xl mb-12 font-light leading-relaxed">
                  {banner.subtitle}
                </p>
                <div className="reveal">
                  <button className="px-14 py-5 border border-white/30 text-white font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-500">
                    Shop the Look
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Indicators */}
      <div className="absolute right-12 top-1/2 -translate-y-1/2 flex flex-col gap-6 z-30">
        {banners.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className="group flex items-center gap-4"
          >
            <span className={`text-[10px] font-bold transition-all duration-300 ${current === index ? "text-amber-500 opacity-100" : "text-white opacity-0 group-hover:opacity-40"}`}>
              0{index + 1}
            </span>
            <div className={`transition-all duration-500 w-1 h-8 ${
              current === index ? "bg-amber-500" : "bg-white/20 group-hover:bg-white/50"
            }`} />
          </button>
        ))}
      </div>
    </section>
  );
}