
"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type FocusArea = {
  number: string | number;
  title: string;
  description: string;
};

type FocusProps = {
  focusAreas: FocusArea[];
};

export default function Focus({ focusAreas }: FocusProps) {

  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {

          // INTRODUCTION TIMELINE

          const intro = gsap.timeline({
            scrollTrigger: {
              trigger: ".focus-intro",
              start: "top 85%",
              once: true,
            },
          });

          // Typewriter effect

          intro

            .set(".focus-cursor", {
              autoAlpha: 1,
            })

            .fromTo(
              ".focus-letter",
              {
                autoAlpha: 0,
              },
              {
                autoAlpha: 1,
                duration: 0.01,
                stagger: 0.065,
                ease: "none",
              }
            )

            .to(".focus-cursor", {
              autoAlpha: 0,
              duration: 0.15,
            })

            // Headline word reveal

            .from(
              ".focus-heading-word",
              {
                yPercent: 115,
                duration: 0.9,
                stagger: 0.12,
                ease: "power4.out",
              },
              "-=0.2"
            )

            // Introduction description

            .from(
              ".focus-intro-description",
              {
                y: 25,
                autoAlpha: 0,
                duration: 0.85,
                ease: "power3.out",
              },
              "-=0.4"
            );

          // INDIVIDUAL FOCUS AREAS

          const rows = gsap.utils.toArray<HTMLElement>(
            ".focus-row"
          );

          rows.forEach((row) => {

            const line = row.querySelector(
              ".focus-line"
            );

            const number = row.querySelector(
              ".focus-number"
            );

            const words = row.querySelectorAll(
              ".focus-title-word"
            );

            const description = row.querySelector(
              ".focus-description"
            );

            const timeline = gsap.timeline({
              scrollTrigger: {
                trigger: row,
                start: "top 90%",
                once: true,
              },
            });

            // Draw horizontal dividing line

            timeline.from(line, {
              scaleX: 0,
              transformOrigin: "left center",
              duration: 0.85,
              ease: "power3.inOut",
            });

            // Reveal number horizontally

            timeline.from(
              number,
              {
                x: -25,
                autoAlpha: 0,
                duration: 0.6,
                ease: "power3.out",
              },
              "-=0.5"
            );

            // Reveal title word by word

            timeline.from(
              words,
              {
                yPercent: 115,
                duration: 0.8,
                stagger: 0.1,
                ease: "power4.out",
              },
              "-=0.4"
            );

            // Reveal description

            timeline.from(
              description,
              {
                y: 20,
                autoAlpha: 0,
                duration: 0.75,
                ease: "power3.out",
              },
              "-=0.4"
            );

          });

        }
      );

      return () => mm.revert();
    },
    {
      scope: sectionRef,
      dependencies: [focusAreas],
      revertOnUpdate: true,
    }
  );

  const headingWords = [
    "What",
    "drives",
    "my",
    "work.",
  ];

  const sectionTitle = "Areas of focus";

  return (
    <section
      ref={sectionRef}
      id="focus"
      className="overflow-hidden bg-ivory"
    >

      <div className="mx-auto grid max-w-[1440px] gap-12 px-6 py-20 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20 lg:px-16 lg:py-28">

        {/* INTRODUCTION */}

        <div className="focus-intro min-w-0">

          {/* TYPEWRITER LABEL */}

          <p
            aria-label={sectionTitle}
            className="text-[1.2rem] font-semibold uppercase tracking-[0.22em] text-tomato"
          >

            <span aria-hidden="true">

              {sectionTitle.split("").map((letter, index) => (

                <span
                  key={index}
                  className="focus-letter inline-block"
                >
                  {letter === " " ? "\u00A0" : letter}
                </span>

              ))}

              <span
                className="focus-cursor ml-1 inline-block h-[1em] w-[2px] animate-pulse bg-tomato align-middle opacity-0 motion-reduce:animate-none"
              />

            </span>

          </p>

          {/* HEADLINE WORD REVEAL */}

          <h2
            aria-label="What drives my work."
            className="mt-5 max-w-xl text-[clamp(3rem,5vw,5rem)] font-bold leading-[1.02] tracking-[-0.055em]"
          >

            {headingWords.map((word, index) => (

              <span key={index} aria-hidden="true">

                <span className="inline-block overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em]">

                  <span
                    className={`focus-heading-word inline-block ${
                      word === "work." ? "text-tomato" : ""
                    }`}
                  >
                    {word}
                  </span>

                </span>

                {index < headingWords.length - 1 && " "}

              </span>

            ))}

          </h2>

          <p className="focus-intro-description mt-6 max-w-sm text-base leading-relaxed text-muted">

            Looking beyond the plate to understand the
            people, infrastructure and decisions that
            shape our food systems.

          </p>

        </div>

        {/* FOCUS AREAS */}

        <div className="min-w-0 border-b border-forest/15">

          {focusAreas.map((area) => (

            <div
              key={area.number}
              className="focus-row group relative grid grid-cols-[40px_1fr] gap-4 py-7 lg:grid-cols-[55px_1fr] lg:py-9"
            >

              {/* ANIMATED DIVIDER */}

              <div
                aria-hidden="true"
                className="focus-line absolute left-0 top-0 h-px w-full bg-forest/15 transition-colors duration-300 group-hover:bg-tomato/50"
              />

              {/* AREA NUMBER */}

              <span className="focus-number pt-1 text-xs font-semibold tracking-widest text-tomato">

                {area.number}

              </span>

              {/* AREA CONTENT */}

              <div className="min-w-0">

                <h3
                  aria-label={area.title}
                  className="text-2xl font-bold tracking-tight transition-colors duration-300 group-hover:text-tomato lg:text-3xl"
                >

                  {area.title.split(" ").map((word, index, words) => (

                    <span key={index} aria-hidden="true">

                      <span className="inline-block overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em]">

                        <span className="focus-title-word inline-block">

                          {word}

                        </span>

                      </span>

                      {index < words.length - 1 && " "}

                    </span>

                  ))}

                </h3>

                <p className="focus-description mt-3 max-w-lg text-sm leading-[1.8] text-muted lg:text-base">

                  {area.description}

                </p>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}
