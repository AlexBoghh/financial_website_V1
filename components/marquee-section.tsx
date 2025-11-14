"use client";
import { ThreeDMarquee } from "@/components/ui/3d-marquee";

export default function MarqueeSection() {
  const images = [
    "/map.png",
    "/usi_remit_sparks.png",
    "/hero_example_1.png",
    "https://assets.aceternity.com/cloudinary_bkp/Tooltip_luwy44.png",
    "/hero_example_2.png",
    "/light.png",
    "/button screen.png",
    "/button screen.png",
    "/usi_remit_sparks.png",
    "/hero_example_1.png",
    "/hero_example_2.png",
    "/light.png",
    "https://assets.aceternity.com/signup-form.png",
    "/usi_remit_sparks.png",
    "/map.png",
    "/hero_example_3.png",
    "/usi_remit_sparks.png",
    "/hero_example_1.png",
    "/hero_example_2.png",
    "/light.png",
    "/button screen.png",
    "/map.png",
    "https://assets.aceternity.com/cloudinary_bkp/Infinite_Moving_Cards_evhzur.png",
    "/usi_remit_sparks.png",
    "/hero_example_1.png",
    "/hero_example_2.png",
    "/light.png",
    "/button screen.png",
    "/map.png",
    "/usi_remit_sparks.png",
    "/hero_example_3.png",
  ];

  return (
    <section className="py-16 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl font-bold md:text-5xl">
            Trusted by businesses worldwide
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Join thousands of companies using our platform to send payments across borders instantly and securely.
          </p>
        </div>
      </div>
      <div className="w-full my-10 relative">
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-background to-transparent z-10 pointer-events-none"></div>
        <ThreeDMarquee images={images} />
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10 pointer-events-none"></div>
      </div>
    </section>
  );
}
