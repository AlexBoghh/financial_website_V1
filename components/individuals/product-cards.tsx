"use client";

import React, { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ProductCards() {
  const services = [
    {
      text: "INSTANT TRANSFERS",
      hoverText: "Send money globally"
    },
    {
      text: "ZERO FEES",
      hoverText: "Transparent"
    },
    {
      text: "150+ COUNTRIES",
      hoverText: "Global reach"
    },
    {
      text: "REAL-TIME RATES",
      hoverText: "Best exchange rates"
    },
    {
      text: "SECURE & TRUSTED",
      hoverText: "FCA regulated"
    }
  ];

  useEffect(() => {
    const textElements = gsap.utils.toArray('.text');

    textElements.forEach((text: any) => {
      gsap.to(text, {
        backgroundSize: '100%',
        ease: 'none',
        scrollTrigger: {
          trigger: text,
          start: 'center 80%',
          end: 'center 20%',
          scrub: true,
        },
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <>
      <style jsx global>{`
        .text-effect-container {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: flex-start;
          min-height: 100vh;
        }

        @media (min-width: 768px) {
          .text-effect-container {
            min-height: 200vh;
          }
        }

        .text {
          font-size: 9vw;
          font-weight: 700;
          letter-spacing: -0.02em;
          line-height: 100%;
          margin: 0;
          padding: 1.5rem 0;
          width: 100%;
        }

        @media (min-width: 768px) {
          .text {
            padding: 3rem 0;
          }
        }

        .text {
          color: rgba(182, 182, 182, 0.2);
          background: linear-gradient(to right, #AE0059, #E5007D, #FB9D0C) no-repeat;
          -webkit-background-clip: text;
          background-clip: text;
          background-size: 0%;
          transition: background-size cubic-bezier(0.1, 0.5, 0.5, 1) 0.5s;
          border-bottom: 1px solid #e2e8f0;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          justify-content: center;
          position: relative;
        }

        .text span {
          position: absolute;
          width: 100%;
          height: 100%;
          background: linear-gradient(to right, #AE0059, #E5007D, #FB9D0C);
          color: white;
          clip-path: polygon(0 50%, 100% 50%, 100% 50%, 0 50%);
          transform-origin: center;
          transition: all cubic-bezier(0.1, 0.5, 0.5, 1) 0.4s;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .text:hover > span {
          clip-path: polygon(0 0, 100% 0, 100% 100%, 0% 100%);
        }
      `}</style>

      <section className="py-12 md:py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-6 md:px-12 lg:px-20">
          <div className="text-effect-container">
            {services.map((service, index) => (
              <h1 key={index} className="text">
                {service.text}
                <span>{service.hoverText}</span>
              </h1>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
