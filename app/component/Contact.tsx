
"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const contactOptions = [
  {
    number: "01",
    title: "Speaking engagements",
  },
  {
    number: "02",
    title: "Media enquiries",
  },
  {
    number: "03",
    title: "Partnerships",
  },
];

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {

          // Draw the top divider

          gsap.from(".contact-divider", {
            scaleX: 0,
            transformOrigin: "left center",
            duration: 1.2,
            ease: "power3.inOut",
            scrollTrigger: {
              trigger: ".contact-divider",
              start: "top 90%",
              once: true,
            },
          });

          // Headline animation

          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: ".contact-heading",
              start: "top 85%",
              once: true,
            },
          });

          timeline

            .from(".contact-label", {
              x: -80,
              autoAlpha: 0,
              duration: 0.8,
              ease: "power3.out",
            })

            .from(
              ".contact-word",
              {
                yPercent: 115,
                duration: 0.9,
                stagger: 0.09,
                ease: "power4.out",
              },
              "-=0.4"
            )

            .from(
              ".contact-accent",
              {
                y: 40,
                rotation: -3,
                scale: 0.95,
                autoAlpha: 0,
                duration: 1,
                transformOrigin: "left center",
                ease: "back.out(1.4)",
              },
              "-=0.35"
            )

            .from(
              ".contact-underline",
              {
                scaleX: 0,
                transformOrigin: "left center",
                duration: 0.8,
                ease: "power3.inOut",
              },
              "-=0.4"
            );

          // Description

          gsap.from(".contact-description", {
            y: 30,
            autoAlpha: 0,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".contact-description",
              start: "top 90%",
              once: true,
            },
          });

          // Contact options

          gsap.from(".contact-option", {
            x: 60,
            autoAlpha: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".contact-options",
              start: "top 90%",
              once: true,
            },
          });

        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const headingWords = [
    "Let's",
    "talk",
    "about",
  ];

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="overflow-hidden bg-cream"
    >

      <div className="mx-auto max-w-[1440px] px-6 py-20 lg:px-16 lg:py-28">

        <div className="relative pt-12 lg:pt-16">

          {/* ANIMATED TOP DIVIDER */}

          <div
            aria-hidden="true"
            className="contact-divider absolute left-0 top-0 h-px w-full bg-forest/20"
          />

          {/* SECTION HEADING */}

          <div className="contact-heading">

            <p className="contact-label text-[1.2rem] font-semibold uppercase tracking-[0.22em] text-tomato">
              Let&apos;s connect
            </p>

            <h2
              aria-label="Let's talk about the future of food."
              className="mt-6 max-w-5xl text-[clamp(3.2rem,7vw,7rem)] font-bold leading-[0.98] tracking-[-0.06em]"
            >

              {headingWords.map((word, index) => (

                <span key={index} aria-hidden="true">

                  <span className="inline-block overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em]">

                    <span className="contact-word inline-block">
                      {word}
                    </span>

                  </span>

                  {" "}

                </span>

              ))}

              <br className="hidden md:block" />

              <span
                aria-hidden="true"
                className="contact-accent relative inline-block max-w-full text-tomato"
              >

                the future of food.

                {/* HAND-DRAWN UNDERLINE */}

                <svg
                  viewBox="0 0 600 20"
                  preserveAspectRatio="none"
                  fill="none"
                  className="contact-underline pointer-events-none absolute -bottom-3 left-0 h-[10px] w-full lg:h-[15px]"
                  aria-hidden="true"
                >

                  <path
                    d="M3 15 Q150 0 300 10 T597 5"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />

                </svg>

              </span>

            </h2>

          </div>

          {/* CONTACT CONTENT */}

          <div className="mt-12 grid gap-10 md:grid-cols-2 lg:mt-16 lg:gap-20">

            {/* DESCRIPTION */}

            <div className="contact-description">

              <p className="max-w-xl text-base leading-[1.85] text-forest/80 lg:text-lg">

                Available for speaking engagements, media
                interviews, strategic collaborations and
                conversations that move food systems forward.

              </p>

            </div>

            {/* INTERACTIVE CONTACT OPTIONS */}
{/* INTERACTIVE CONTACT OPTIONS */}

<div className="contact-options cursor-pointer flex min-w-0 flex-col border-t border-forest/15">

  {contactOptions.map((item) => (

    <div
      key={item.number}
      className="contact-option group relative isolate overflow-hidden border-b border-forest/15 transition-colors duration-300 hover:border-tomato active:border-tomato"
    >

      {/* SLIDING TOMATO BACKGROUND */}

      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 origin-left scale-x-0 bg-tomato transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 group-active:scale-x-100 motion-reduce:transition-none"
      />

      <div className="flex min-h-[80px] items-center justify-between gap-4 py-5 pr-3 transition-all duration-300 group-hover:pl-4 group-active:pl-4 lg:min-h-[96px]">

        <div className="flex min-w-0 items-center gap-4 lg:gap-6">

          {/* NUMBER */}

          <span className="shrink-0 text-[10px] font-semibold tracking-widest text-tomato transition-colors duration-300 group-hover:text-cream group-active:text-cream">
            {item.number}
          </span>

          {/* TITLE */}

          <span className="font-heading text-xl font-semibold text-forest transition-colors duration-300 group-hover:text-cream group-active:text-cream lg:text-2xl">
            {item.title}
          </span>

        </div>


      </div>

    </div>

  ))}

</div>

          </div>

        </div>

      </div>

    </section>
  );
}
