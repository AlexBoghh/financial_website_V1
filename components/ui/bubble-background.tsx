"use client";

import { motion, useMotionValue, useSpring, type SpringOptions } from "framer-motion";
import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type ColorConfig = {
  first: string;
  second: string;
  third: string;
  fourth: string;
  fifth: string;
  sixth: string;
};

interface BubbleBackgroundProps {
  children?: ReactNode;
  className?: string;
  interactive?: boolean;
  transition?: SpringOptions;
  colors?: ColorConfig;
}

export function BubbleBackground({
  children,
  className,
  interactive = false,
  transition = { stiffness: 100, damping: 20 },
  colors = {
    first: "174,0,89",      // #AE0059 - Brand pink
    second: "229,0,125",    // #E5007D - Brand magenta
    third: "251,157,12",    // #FB9D0C - Brand orange
    fourth: "200,50,100",   // Pink variant
    fifth: "255,100,50",    // Orange variant
    sixth: "220,70,120",    // Magenta variant
  },
}: BubbleBackgroundProps) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, transition);
  const springY = useSpring(mouseY, transition);

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!interactive || !containerRef.current) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;

      mouseX.set(e.clientX - rect.left);
      mouseY.set(e.clientY - rect.top);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [interactive, mouseX, mouseY]);

  return (
    <div
      ref={containerRef}
      className={cn("relative w-full h-full overflow-hidden", className)}
      style={{
        "--color-first": colors.first,
        "--color-second": colors.second,
        "--color-third": colors.third,
        "--color-fourth": colors.fourth,
        "--color-fifth": colors.fifth,
        "--color-sixth": colors.sixth,
        background: "linear-gradient(135deg, rgb(174,0,89) 0%, rgb(229,0,125) 50%, rgb(251,157,12) 100%)",
      } as React.CSSProperties}
    >
      <svg className="absolute inset-0 w-0 h-0">
        <defs>
          <filter id="gooey-effect">
            <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -8"
              result="goo"
            />
            <feBlend in="SourceGraphic" in2="goo" />
          </filter>
        </defs>
      </svg>

      <div
        className="absolute inset-0"
        style={{
          filter: "url(#gooey-effect)",
        }}
      >
        {/* Bubble 1 */}
        <motion.div
          className="bubble bubble-1"
          style={
            interactive
              ? {
                  x: springX,
                  y: springY,
                }
              : {}
          }
        />

        {/* Bubble 2 */}
        <motion.div
          className="bubble bubble-2"
          style={
            interactive
              ? {
                  x: springX,
                  y: springY,
                }
              : {}
          }
        />

        {/* Bubble 3 */}
        <motion.div
          className="bubble bubble-3"
          style={
            interactive
              ? {
                  x: springX,
                  y: springY,
                }
              : {}
          }
        />

        {/* Bubble 4 */}
        <motion.div
          className="bubble bubble-4"
          style={
            interactive
              ? {
                  x: springX,
                  y: springY,
                }
              : {}
          }
        />

        {/* Bubble 5 */}
        <motion.div
          className="bubble bubble-5"
          style={
            interactive
              ? {
                  x: springX,
                  y: springY,
                }
              : {}
          }
        />

        {/* Bubble 6 */}
        <motion.div
          className="bubble bubble-6"
          style={
            interactive
              ? {
                  x: springX,
                  y: springY,
                }
              : {}
          }
        />
      </div>

      {children && <div className="relative z-10">{children}</div>}

      <style jsx>{`
        .bubble {
          position: absolute;
          border-radius: 50%;
          mix-blend-mode: soft-light;
          opacity: 0.6;
        }

        .bubble-1 {
          width: 300px;
          height: 300px;
          background: rgb(var(--color-first));
          animation: float-1 35s infinite ease-in-out;
          left: 10%;
          top: 20%;
        }

        .bubble-2 {
          width: 250px;
          height: 250px;
          background: rgb(var(--color-second));
          animation: float-2 40s infinite ease-in-out;
          right: 15%;
          top: 30%;
        }

        .bubble-3 {
          width: 200px;
          height: 200px;
          background: rgb(var(--color-third));
          animation: float-3 30s infinite ease-in-out;
          left: 50%;
          top: 10%;
        }

        .bubble-4 {
          width: 280px;
          height: 280px;
          background: rgb(var(--color-fourth));
          animation: float-4 38s infinite ease-in-out;
          right: 25%;
          bottom: 20%;
        }

        .bubble-5 {
          width: 220px;
          height: 220px;
          background: rgb(var(--color-fifth));
          animation: float-5 33s infinite ease-in-out;
          left: 30%;
          bottom: 15%;
        }

        .bubble-6 {
          width: 260px;
          height: 260px;
          background: rgb(var(--color-sixth));
          animation: float-6 36s infinite ease-in-out;
          left: 60%;
          top: 50%;
        }

        @keyframes float-1 {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 40px) scale(0.9);
          }
        }

        @keyframes float-2 {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          25% {
            transform: translate(-40px, 30px) scale(1.15);
          }
          50% {
            transform: translate(20px, -20px) scale(0.85);
          }
          75% {
            transform: translate(30px, 40px) scale(1.05);
          }
        }

        @keyframes float-3 {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(-30px, 40px) scale(0.9);
          }
          66% {
            transform: translate(40px, -30px) scale(1.1);
          }
        }

        @keyframes float-4 {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          25% {
            transform: translate(35px, -25px) scale(1.1);
          }
          50% {
            transform: translate(-25px, 35px) scale(0.95);
          }
          75% {
            transform: translate(15px, -40px) scale(1.05);
          }
        }

        @keyframes float-5 {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(-35px, -30px) scale(1.12);
          }
          66% {
            transform: translate(25px, 35px) scale(0.88);
          }
        }

        @keyframes float-6 {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          25% {
            transform: translate(20px, 45px) scale(0.92);
          }
          50% {
            transform: translate(-35px, -20px) scale(1.08);
          }
          75% {
            transform: translate(40px, 15px) scale(1.02);
          }
        }
      `}</style>
    </div>
  );
}
