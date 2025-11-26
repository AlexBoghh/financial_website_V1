"use client";

import { useState } from "react";
import { motion } from "motion/react";
import Image from "next/image";

const steps = [
  {
    id: 1,
    url: "/delivery_methods/step-1.png",
    title: "Enter Amount",
    description: "Input the amount you want to send and select your currencies",
    number: "01"
  },
  {
    id: 2,
    url: "/delivery_methods/step-2.png",
    title: "See Live Rates",
    description: "View real-time exchange rates and transparent fees instantly",
    number: "02"
  },
  {
    id: 3,
    url: "/delivery_methods/step-3.png",
    title: "Choose Method",
    description: "Select payment and delivery options that suit you best",
    number: "03"
  },
  {
    id: 4,
    url: "/delivery_methods/step-4.png",
    title: "Confirm & Send",
    description: "Review all details and complete your transfer securely",
    number: "04"
  }
];

// Mobile Gallery - Vertical cards layout
function MobileGallery() {
  return (
    <div className="flex flex-col gap-6 px-4">
      {steps.map((item) => (
        <div
          key={item.id}
          className="rounded-2xl h-[280px] relative overflow-hidden bg-gray-100 shadow-lg"
        >
          <Image
            src={item.url}
            alt={item.title}
            fill
            className="object-cover"
            sizes="100vw"
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#AE0059]/20 to-[#FB9D0C]/20 z-[1]" />

          {/* Step Number Badge */}
          <div className="absolute top-4 left-4 w-12 h-12 rounded-full backdrop-blur-xl bg-white/20 border-2 border-white/40 flex items-center justify-center shadow-2xl z-10">
            <span className="font-bold text-white text-lg">{item.number}</span>
          </div>

          {/* Content */}
          <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/85 to-transparent z-[2]">
            <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
            <p className="text-sm text-white/90 leading-relaxed">{item.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function Gallery({ items, index, setIndex }: {
  items: typeof steps;
  index: number;
  setIndex: (index: number) => void;
}) {
  return (
    <div className="w-full overflow-hidden pb-10 pt-8">
      <div className="flex md:gap-4 gap-3 justify-center items-center px-6">
        {items.map((item, i) => (
          <motion.div
            key={item.id}
            whileTap={{ scale: 0.98 }}
            className={`rounded-3xl ${
              index === i
                ? "xl:w-[500px] lg:w-[420px] md:w-[360px] w-[280px]"
                : "xl:w-[120px] lg:w-[100px] md:w-[80px] w-[60px]"
            } xl:h-[400px] lg:h-[360px] md:h-[320px] h-[280px] shrink-0 transition-[width] ease-in-out duration-300 cursor-pointer relative overflow-hidden bg-gray-100 shadow-lg hover:shadow-2xl`}
            onMouseEnter={() => setIndex(i)}
          >
            {/* Background Image */}
            <Image
              src={item.url}
              alt={item.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 200px, (max-width: 1024px) 240px, 320px"
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#AE0059]/20 to-[#FB9D0C]/20 z-[1]" />

            {/* Step Number Badge - Glassmorphism */}
            <div className={`absolute ${
              index === i ? "top-6 left-6" : "top-6 left-1/2 -translate-x-1/2"
            } rounded-full flex items-center justify-center z-10 ${
              index === i ? "w-16 h-16" : "w-14 h-14"
            } transition-all duration-300 backdrop-blur-xl bg-white/20 border-2 border-white/40 shadow-2xl`}>
              <span className={`font-bold text-white ${
                index === i ? "text-2xl" : "text-xl"
              } transition-all duration-300`}>{item.number}</span>
            </div>

            {/* Content - Only show on active */}
            {index === i && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/85 to-transparent z-[2]"
              >
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">{item.title}</h3>
                <p className="text-base md:text-lg text-white/95 leading-relaxed">{item.description}</p>
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default function HowItWorks() {
  const [index, setIndex] = useState(0);

  return (
    <section className="py-16 md:py-32 bg-white">
      <div className="container mx-auto px-2 md:px-6">
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-8 md:mb-16 px-4">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 md:mb-6">
            How It Works
          </h2>
          <p className="text-lg md:text-xl lg:text-2xl text-gray-600">
            Calculate and send money in just 4 simple steps with complete transparency.
          </p>
        </div>

        {/* Mobile Gallery - Vertical layout */}
        <div className="md:hidden">
          <MobileGallery />
        </div>

        {/* Desktop Interactive Gallery */}
        <div className="hidden md:block">
          <Gallery items={steps} index={index} setIndex={setIndex} />
        </div>
      </div>
    </section>
  );
}
