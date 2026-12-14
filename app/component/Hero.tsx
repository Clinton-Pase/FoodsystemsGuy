
"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          const tl = gsap.timeline({
            defaults: {
              ease: "power3.out",
            },
          });

          // Opening label
          tl.from(".hero-label", {
            y: 25,
            autoAlpha: 0,
            duration: 0.7,
          });

          // Staggered headline reveal
          tl.from(
            ".hero-word",
            {
              yPercent: 115,
              duration: 0.95,
              stagger: 0.085,
              ease: "power4.out",
            },
            "-=0.4"
          );

          // Portrait mask reveal
          tl.from(
            ".hero-portrait",
            {
              clipPath: "inset(100% 0% 0% 0%)",
              duration: 1.4,
              ease: "power4.inOut",
            },
            0.25
          );

          // Portrait scale reveal
          tl.from(
            ".hero-image-inner",
            {
              scale: 1.15,
              duration: 1.7,
              ease: "power3.out",
            },
            0.25
          );

          // Supporting description
          tl.from(
            ".hero-description",
            {
              y: 35,
              autoAlpha: 0,
              duration: 0.85,
            },
            "-=0.65"
          );

          // CTA buttons
          tl.from(
            ".hero-action",
            {
              y: 25,
              autoAlpha: 0,
              duration: 0.7,
              stagger: 0.12,
            },
            "-=0.5"
          );

          // Portrait caption
          tl.from(
            ".hero-caption",
            {
              y: 20,
              autoAlpha: 0,
              duration: 0.8,
            },
            "-=0.6"
          );
        }
      );

      // Desktop portrait parallax
      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.fromTo(
            ".hero-parallax",
            {
              yPercent: 0,
              scale: 1.12,
            },
            {
              yPercent: 5,
              scale: 1.12,
              ease: "none",
              scrollTrigger: {
                trigger: heroRef.current,
                start: "top top",
                end: "bottom top",
                scrub: 1.2,
              },
            }
          );
        }
      );

      return () => mm.revert();
    },
    { scope: heroRef }
  );

  const headline = [
    "Food",
    "is",
    "more",
    "than",
    "what",
    "we",
    "eat.",
  ];

  return (
    <section ref={heroRef} className="bg-cream">
      <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-6 pb-20 pt-12 md:grid-cols-[1.2fr_1fr] lg:gap-20 lg:px-16 lg:pb-28 lg:pt-16">

        {/* HERO CONTENT */}

        <div>

          {/* Opening label */}

          <div className="hero-label mb-7 flex items-center gap-3">

         

            <p className="text-[1.3rem] font-semibold uppercase tracking-[0.22em] text-tomato">
              Food. People. Systems.
            </p>

          </div>

          {/* Animated headline */}

          <h1
            aria-label="Food is more than what we eat."
            className="max-w-[800px] font-heading text-[clamp(3.5rem,6.8vw,7.5rem)] font-bold leading-[0.95] tracking-[-0.065em]"
          >
            {headline.map((word, index) => (
              <span key={index} aria-hidden="true">
                <span className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]">
                  <span
                    className={`hero-word inline-block ${
                      word === "eat." ? "text-tomato" : ""
                    }`}
                  >
                    {word}
                  </span>
                </span>

                {index < headline.length - 1 ? " " : ""}
              </span>
            ))}
          </h1>

          {/* Supporting description */}

          <p className="hero-description mt-8 max-w-[550px] text-base leading-[1.85] text-forest/85 lg:text-lg">
            I&apos;m Michael Akinsete, The Food Systems Guy.
            I follow the journey of food across Nigeria and
            Africa to explain why it costs what it costs,
            who earns a living from it, and what we can do
            better.
          </p>

          {/* Hero actions */}

       
{/* Hero actions */}

<div className="mt-9 grid w-full grid-cols-1 gap-3 sm:max-w-[480px] sm:grid-cols-2 sm:gap-4">

  <div className="hero-action w-full">

    <a
      href="#insights"
      className="inline-flex min-h-[56px] w-full items-center justify-center bg-forest px-6 py-4 text-center text-sm font-semibold text-cream transition-all duration-300 hover:bg-black hover:-translate-y-1 active:bg-tomato active:scale-[0.97] motion-reduce:transform-none"
    >
      Explore my insights
    </a>

  </div>

  <div className="hero-action w-full">

    <a
      href="#contact"
      className="inline-flex min-h-[56px] w-full items-center justify-center bg-tomato px-6 py-4 text-center text-sm font-semibold text-cream transition-all duration-300 hover:bg-forest hover:-translate-y-1 active:bg-forest active:scale-[0.97] motion-reduce:transform-none"
    >
      Book me to speak
    </a>

  </div>

</div>

        </div>

        {/* HERO PORTRAIT */}

        <div className="mx-auto w-full max-w-[500px]">

          <div className="hero-portrait group relative aspect-[4/5] overflow-hidden rounded-t-[50%] bg-forest/10">

            <div className="hero-parallax absolute inset-0">

              <div className="hero-image-inner absolute inset-0">

                <Image
                  src="/images/about.jpg"
                  alt="Michael Akinsete, The Food Systems Guy"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 500px"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 group-active:scale-105 motion-reduce:transform-none"
                />

              </div>

            </div>

          </div>

          {/* Portrait caption */}

          <div className="hero-caption mt-5 flex flex-wrap items-end justify-between gap-3 border-b border-forest/20 pb-5">

            <div>

              <p className="font-heading text-2xl font-bold tracking-tight">
                Michael Akinsete
              </p>

              <p className="mt-1 text-sm font-medium text-tomato">
                The Food Systems Guy
              </p>

            </div>

            <span className="text-xs text-muted">
              Lagos, Nigeria
            </span>

          </div>

        </div>

      </div>
    </section>
  );
}
