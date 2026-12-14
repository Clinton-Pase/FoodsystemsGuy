


"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const credentials = [
  {
    label: "Entrepreneurship",
    title: "Co-founder & CMO",
    organisation: "Ecotutu",
  },
  {
    label: "Leadership",
    title: "Deputy National Director",
    organisation: "World Food Forum Nigeria",
  },
  {
    label: "Recognition",
    title: "Agropreneur of the Year 2025",
    organisation: "Netherlands Consulate in Nigeria",
  },
];

export default function About() {
  const aboutRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {

          // Photograph: playful slide and rotation

          gsap.fromTo(
            ".about-photo",
            {
              x: -65,
              y: 30,
              rotation: -5,
              autoAlpha: 0,
            },
            {
              x: 0,
              y: 0,
              rotation: 0,
              autoAlpha: 1,
              duration: 1.4,
              ease: "power4.out",
              scrollTrigger: {
                trigger: ".about-photo",
                start: "top 85%",
                once: true,
              },
            }
          );

          // Photograph mask reveal

          gsap.fromTo(
            ".about-photo-mask",
            {
              clipPath: "inset(100% 0% 0% 0%)",
            },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1.3,
              ease: "power3.inOut",
              scrollTrigger: {
                trigger: ".about-photo",
                start: "top 85%",
                once: true,
              },
            }
          );

          // Award caption

          gsap.from(".about-caption", {
            y: -25,
            autoAlpha: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".about-caption",
              start: "top 95%",
              once: true,
            },
          });

          // Story heading timeline

          const headingTimeline = gsap.timeline({
            scrollTrigger: {
              trigger: ".about-heading",
              start: "top 85%",
              once: true,
            },
          });

          headingTimeline
            .from(".about-label", {
              x: 80,
              autoAlpha: 0,
              duration: 0.9,
              ease: "power3.out",
            })

            .from(
              ".about-heading-word",
              {
                yPercent: 115,
                duration: 0.9,
                stagger: 0.07,
                ease: "power4.out",
              },
              "-=0.5"
            )

            .from(
              ".about-tomato",
              {
                scale: 0.65,
                rotation: -8,
                autoAlpha: 0,
                duration: 1,
                transformOrigin: "left center",
                ease: "back.out(1.7)",
              },
              "-=0.3"
            )

            .from(
              ".tomato-underline",
              {
                scaleX: 0,
                transformOrigin: "left center",
                duration: 0.65,
                ease: "power2.inOut",
              },
              "-=0.5"
            );

          // Story paragraphs reveal independently

          gsap.utils
            .toArray<HTMLElement>(".about-paragraph")
            .forEach((paragraph) => {
              gsap.from(paragraph, {
                y: 30,
                autoAlpha: 0,
                duration: 0.85,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: paragraph,
                  start: "top 92%",
                  once: true,
                },
              });
            });

          // Engagement link

          gsap.from(".about-link", {
            x: -30,
            autoAlpha: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".about-link",
              start: "top 95%",
              once: true,
            },
          });

          // Animated credentials divider

          gsap.from(".credentials-line", {
            scaleX: 0,
            transformOrigin: "left center",
            duration: 1.2,
            ease: "power3.inOut",
            scrollTrigger: {
              trigger: ".credentials-grid",
              start: "top 90%",
              once: true,
            },
          });

          // Credentials reveal

          ScrollTrigger.batch(".credential-item", {
            start: "top 92%",
            once: true,
            onEnter: (elements) => {
              gsap.fromTo(
                elements,
                {
                  y: 35,
                  autoAlpha: 0,
                },
                {
                  y: 0,
                  autoAlpha: 1,
                  duration: 0.9,
                  stagger: 0.15,
                  ease: "back.out(1.15)",
                  overwrite: true,
                }
              );
            },
          });

        }
      );

      return () => mm.revert();
    },
    { scope: aboutRef }
  );

  const headingWords = [
    "It",
    "started",
    "with",
    "my",
    "mum's",
  ];

  return (
    <section
      ref={aboutRef}
      id="about"
      className="overflow-hidden bg-cream"
    >
      <div className="mx-auto max-w-[1440px] px-6 py-20 lg:px-16 lg:py-28">

        <div className="grid items-start gap-12 md:grid-cols-[0.9fr_1.1fr] lg:gap-24">

          {/* AWARD PHOTOGRAPH */}

          <div className="mx-auto w-full max-w-[500px]">

            <div className="about-photo">

              <div className="about-photo-mask group relative aspect-[4/5] overflow-hidden bg-forest/10">

                <Image
                  src="/images/home2.jpg"
                  alt="Michael Akinsete receiving professional recognition"
                  fill
                  sizes="(max-width: 768px) 100vw, 500px"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 group-active:scale-105 motion-reduce:transform-none"
                />

              </div>

            </div>

            {/* Award caption */}

            <div className="mt-5 overflow-hidden">

              <div className="about-caption border-l-2 border-tomato pl-4">

                <p className="font-heading text-xl font-bold">
                  Agropreneur of the Year, 2025
                </p>

                <p className="mt-1 text-xs leading-relaxed text-muted">
                  Netherlands Consulate in Nigeria
                </p>

              </div>

            </div>

          </div>

          {/* PERSONAL STORY */}

          <div>

            <div className="about-heading">

              <p className="about-label text-[1.2rem] font-semibold uppercase tracking-[0.22em] text-tomato">
                The person behind the perspective
              </p>

              {/* Animated headline */}

              <h2
                aria-label="It started with my mum's tomatoes."
                className="mt-5 max-w-2xl text-[clamp(2.8rem,5.5vw,5.5rem)] font-bold leading-[0.98] tracking-[-0.055em]"
              >

                {headingWords.map((word, index) => (
                  <span key={index} aria-hidden="true">

                    <span className="inline-block overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em]">

                      <span className="about-heading-word inline-block">
                        {word}
                      </span>

                    </span>

                    {" "}

                  </span>
                ))}

                {/* Playful tomato accent */}

                <span
                  aria-hidden="true"
                  className="about-tomato relative inline-block text-tomato"
                >
                  tomatoes.

                  <svg
                    viewBox="0 0 300 18"
                    preserveAspectRatio="none"
                    className="tomato-underline pointer-events-none absolute -bottom-2 left-0 h-[10px] w-full"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 12 Q75 0 150 9 T297 5"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>

                </span>

              </h2>

            </div>

            {/* Opening paragraph */}

            <p className="about-paragraph mt-8 text-lg font-medium leading-relaxed lg:text-xl">
              Growing up, I watched my mum buy{" "}
              <em>esa</em> — tomatoes that were already
              going bad — because that was what we could
              afford.
            </p>

            {/* Story paragraphs */}

            <div className="mt-6 space-y-5 text-base leading-[1.85] text-forest/80">

              <p className="about-paragraph">
                Years later, I stood with farmers who had
                done everything right, only to watch their
                harvest spoil before it could reach the
                market.
              </p>

              <p className="about-paragraph">
                These experiences showed me that food is
                about much more than production. It is
                about access, infrastructure, livelihoods
                and dignity.
              </p>

              <p className="about-paragraph">
                That understanding shaped my journey into
                entrepreneurship and my work as co-founder
                and Chief Marketing Officer of Ecotutu,
                where we address post-harvest losses through
                accessible cold-chain infrastructure.
              </p>

              <p className="about-paragraph">
                Today, as The Food Systems Guy, I explore
                the systems, policies and innovations that
                shape how we produce, distribute and consume
                food across Nigeria and Africa.
              </p>

            </div>

            {/* Engagement link */}

            <div className="about-link mt-8">

              <a
                href="#engagements"
                className="group inline-flex w-fit items-center gap-4 border-b border-forest pb-2 text-sm font-semibold transition-colors duration-300 hover:border-tomato hover:text-tomato active:border-tomato active:text-tomato"
              >
                Explore my engagements


              </a>

            </div>

          </div>

        </div>

        {/* PROFESSIONAL CREDENTIALS */}

        <div className="credentials-grid relative mt-16 pt-10 lg:mt-24">

          {/* Animated dividing line */}

          <div className="credentials-line absolute left-0 top-0 h-px w-full bg-forest/20" />

          <div className="grid gap-8 sm:grid-cols-3">

            {credentials.map((credential) => (

              <div
                key={credential.label}
                className="credential-item"
              >

                <div className="group transition-transform duration-300 hover:-translate-y-2 active:-translate-y-1 motion-reduce:transform-none">

                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-tomato">
                    {credential.label}
                  </p>

                  <h3 className="mt-3 text-xl font-bold leading-tight transition-colors duration-300 group-hover:text-tomato lg:text-2xl">
                    {credential.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {credential.organisation}
                  </p>

                </div>

              </div>

            ))}

          </div>

        </div>

      </div>
    </section>
  );
}
