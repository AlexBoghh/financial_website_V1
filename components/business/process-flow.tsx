"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";
import Link from "next/link";

// Define the step type
type Step = {
  id: number;
  url: string;
  title: string;
  description: string;
  number: string;
  isCTA: boolean;
};

const steps: Step[] = [
  {
    id: 1,
    url: "/remittance_page/step-1.png",
    title: "Create Business Account",
    description: "Sign up in minutes with your company details. Quick verification process gets you started instantly with enterprise-grade security.",
    number: "01",
    isCTA: false
  },
  {
    id: 2,
    url: "/remittance_page/step-2.png",
    title: "Set Up Payment Details",
    description: "Configure your payment preferences, add recipients, and set up approval workflows tailored to your business needs.",
    number: "02",
    isCTA: false
  },
  {
    id: 3,
    url: "/remittance_page/step-3.png",
    title: "Fund Your Account",
    description: "Add funds securely via bank transfer or card. Your money is protected with bank-level encryption and compliance.",
    number: "03",
    isCTA: false
  },
  {
    id: 4,
    url: "/remittance_page/step-4.png",
    title: "Send Payments Globally",
    description: "Execute payments to 200+ countries instantly. Track every transfer in real-time with complete transparency.",
    number: "04",
    isCTA: false
  },
  {
    id: 5,
    url: "",
    title: "Start Saving on Business Transfers",
    description: "Join thousands of businesses who trust us with their international payments",
    number: "→",
    isCTA: true
  }
];

// Mobile Gallery - Vertical cards layout
function MobileGallery() {
  return (
    <div className="flex flex-col gap-6 px-4">
      {steps.filter(s => !s.isCTA).map((item) => (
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
          <div className="absolute inset-0 bg-gradient-to-b from-[#2d5f3f]/20 to-[#1a4d2e]/20 z-[1]" />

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

      {/* CTA Card */}
      <div className="rounded-2xl h-[200px] relative overflow-hidden bg-gradient-to-br from-[#2d5f3f] to-[#1a4d2e] shadow-lg flex flex-col items-center justify-center p-6 text-center">
        <h3 className="text-2xl font-bold text-white mb-3">Start Saving on Business Transfers</h3>
        <p className="text-base text-white/90 mb-4">Join thousands of businesses who trust us</p>
        <Link href="/business/contact-sales" className="px-6 py-3 bg-white text-[#2d5f3f] rounded-xl font-bold text-base hover:shadow-2xl transition-all">
          Get Started Now
        </Link>
      </div>
    </div>
  );
}

export default function ProcessFlow() {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (open) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <section className="py-16 md:py-32 bg-white">
      <div className="container mx-auto px-2 md:px-6">
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-8 md:mb-16 px-4">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 md:mb-6">
            Send Payments in Just 4 Steps
          </h2>
          <p className="text-lg md:text-xl lg:text-2xl text-gray-600">
            Fast, secure, and transparent business transfers
          </p>
        </div>

        {/* Mobile Gallery - Vertical layout */}
        <div className="md:hidden">
          <MobileGallery />
        </div>

        {/* Desktop Interactive Gallery */}
        <div className="hidden md:block">
          <Gallery items={steps} index={index} setIndex={setIndex} setOpen={setOpen} />
        </div>

        {/* Modal */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              key="overlay"
              className="dark:bg-black/40 bg-white/40 backdrop-blur-lg fixed inset-0 z-50 top-0 left-0 bottom-0 right-0 w-full h-full grid place-content-center"
              onClick={() => setOpen(false)}
            >
              <div onClick={(e) => e.stopPropagation()}>
                <motion.div
                  layoutId={steps[index].id.toString()}
                  className="lg:w-[500px] md:w-[450px] w-[380px] lg:h-[500px] md:h-[450px] h-[380px] rounded-2xl relative cursor-default overflow-hidden bg-gray-100"
                >
                  {/* Background Image */}
                  <Image
                    src={steps[index].url}
                    alt={steps[index].title}
                    fill
                    className="object-cover"
                    sizes="500px"
                  />

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-b from-[#2d5f3f]/20 to-[#1a4d2e]/20 z-[1]" />

                  {/* Step Number - Glassmorphism */}
                  <div className="absolute top-8 left-8 w-20 h-20 rounded-full backdrop-blur-xl bg-white/20 border-2 border-white/40 flex items-center justify-center shadow-2xl z-10">
                    <span className="text-4xl font-bold text-white">{steps[index].number}</span>
                  </div>

                  {/* Content */}
                  <article className="dark:bg-black/70 bg-white/90 backdrop-blur-md absolute bottom-0 left-0 w-full rounded-t-2xl p-8 z-[2]">
                    <motion.h1
                      initial={{ scaleY: 0.2 }}
                      animate={{ scaleY: 1 }}
                      exit={{ scaleY: 0.2 }}
                      transition={{ duration: 0.2, delay: 0.2 }}
                      className="text-2xl font-bold text-gray-900 mb-3"
                    >
                      {steps[index].title}
                    </motion.h1>
                    <motion.p
                      initial={{ y: -10, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -10, opacity: 0 }}
                      transition={{ duration: 0.2, delay: 0.2 }}
                      className="text-base leading-relaxed text-gray-700"
                    >
                      {steps[index].description}
                    </motion.p>
                  </article>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

function Gallery({ items, setIndex, setOpen, index }: {
  items: Step[];
  setIndex: (index: number) => void;
  setOpen: (open: boolean) => void;
  index: number;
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
          } xl:h-[400px] lg:h-[360px] md:h-[320px] h-[280px] shrink-0 transition-[width] ease-in-out duration-300 cursor-pointer relative overflow-hidden ${
            item.isCTA ? "bg-gradient-to-br from-[#2d5f3f] to-[#1a4d2e]" : "bg-gray-100"
          } shadow-lg hover:shadow-2xl`}
          onMouseEnter={() => setIndex(i)}
          onClick={() => {
            if (!item.isCTA) {
              setIndex(i);
              setOpen(true);
            }
          }}
        >
          {/* Background Image for non-CTA cards */}
          {!item.isCTA && (
            <>
              <Image
                src={item.url}
                alt={item.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 200px, (max-width: 1024px) 240px, 320px"
              />
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-[#2d5f3f]/20 to-[#1a4d2e]/20 z-[1]" />
            </>
          )}

          {/* CTA Content - Always visible */}
          {item.isCTA ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center p-8 z-[2]">
              {index === i ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className="text-center"
                >
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">{item.title}</h3>
                  <p className="text-base md:text-lg text-white/95 mb-6 leading-relaxed">{item.description}</p>
                  <Link href="/business/contact-sales" className="px-8 py-4 bg-white text-[#2d5f3f] rounded-xl font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all">
                    Get Started Now
                  </Link>
                </motion.div>
              ) : (
                <div className="text-white text-4xl font-bold">→</div>
              )}
            </div>
          ) : (
            <>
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
            </>
          )}
        </motion.div>
      ))}
      </div>
    </div>
  );
}
