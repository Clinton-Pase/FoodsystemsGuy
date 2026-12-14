
"use client";

import Link from "next/link";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type Engagement = {
  slug: string;
  title: string;
  image?: string | null;
  year?: string | number;
  category?: string;
  event?: string;
  location?: string;
};

type EngagementsProps = {
  engagements: Engagement[];
};

export default function Engagements({
  engagements,
}: EngagementsProps) {

  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {

          // SECTION HEADING

          const headingTimeline = gsap.timeline({
            scrollTrigger: {
              trigger: ".engagement-heading",
              start: "top 85%",
              once: true,
            },
          });

          headingTimeline

            .from(".engagement-label", {
              x: -100,
              autoAlpha: 0,
              duration: 0.9,
              ease: "power3.out",
            })

            .from(
              ".engagement-heading-line",
              {
                yPercent: 110,
                duration: 1,
                stagger: 0.15,
                ease: "power4.out",
              },
              "-=0.5"
            )

            .from(
              ".engagement-description",
              {
                x: 45,
                autoAlpha: 0,
                duration: 0.9,
                ease: "power3.out",
              },
              "-=0.6"
            );

          // PHOTOGRAPH UNFOLDING

          const cards = gsap.utils.toArray<HTMLElement>(
            ".engagement-card"
          );

          cards.forEach((card, index) => {

            const photo = card.querySelector(
              ".engagement-photo"
            );

            const image = card.querySelector(
              ".engagement-image"
            );

            const year = card.querySelector(
              ".engagement-year"
            );

            const information = card.querySelector(
              ".engagement-information"
            );

            const timeline = gsap.timeline({
              scrollTrigger: {
                trigger: card,
                start: "top 88%",
                once: true,
              },
              delay: index * 0.15,
            });

            timeline.fromTo(
              photo,
              {
                rotateX: -75,
                scaleY: 0.8,
                autoAlpha: 0,
                clipPath: "inset(0% 0% 100% 0%)",
                transformOrigin: "top center",
              },
              {
                rotateX: 0,
                scaleY: 1,
                autoAlpha: 1,
                clipPath: "inset(0% 0% 0% 0%)",
                duration: 1.25,
                ease: "power3.out",
              }
            );

            if (image) {
              timeline.from(
                image,
                {
                  scale: 1.2,
                  duration: 1.5,
                  ease: "power3.out",
                },
                0
              );
            }

            if (year) {
              timeline.from(
                year,
                {
                  y: -15,
                  autoAlpha: 0,
                  duration: 0.6,
                  ease: "power3.out",
                },
                0.7
              );
            }

            if (information) {
              timeline.from(
                information,
                {
                  y: 35,
                  autoAlpha: 0,
                  duration: 0.85,
                  ease: "power3.out",
                },
                0.65
              );
            }

          });

          // EMPTY STATE

          if (engagements.length === 0) {
            gsap.from(".engagement-empty", {
              y: 20,
              autoAlpha: 0,
              duration: 0.8,
              ease: "power3.out",
              scrollTrigger: {
                trigger: ".engagement-empty",
                start: "top 95%",
                once: true,
              },
            });
          }

          // ARCHIVE BUTTON

          gsap.from(".engagement-archive", {
            x: -40,
            autoAlpha: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".engagement-archive",
              start: "top 95%",
              once: true,
            },
          });

        }
      );

      return () => mm.revert();
    },
    {
      scope: sectionRef,
      dependencies: [engagements],
      revertOnUpdate: true,
    }
  );

  return (
    <section
      ref={sectionRef}
      id="engagements"
      className="overflow-hidden bg-forest text-cream"
    >

      <div className="mx-auto max-w-[1440px] px-6 py-20 lg:px-16 lg:py-28">

        {/* SECTION HEADING */}

        <div className="engagement-heading grid items-end gap-6 md:grid-cols-[1.2fr_0.8fr] lg:gap-16">

          <div>

            <p className="engagement-label text-[1.2rem] font-semibold uppercase tracking-[0.22em] text-lime">
              Speaking & Engagements
            </p>

            <h2
              aria-label="From the market to the stage."
              className="mt-5 max-w-3xl text-[clamp(3rem,6vw,6rem)] font-bold leading-[0.98] tracking-[-0.055em]"
            >

              <span
                aria-hidden="true"
                className="block overflow-hidden pb-[0.12em] -mb-[0.12em]"
              >
                <span className="engagement-heading-line block">
                  From the market
                </span>
              </span>

              <span
                aria-hidden="true"
                className="block overflow-hidden pb-[0.12em] -mb-[0.12em]"
              >
                <span className="engagement-heading-line block">
                  to the stage.
                </span>
              </span>

            </h2>

          </div>

          <p className="engagement-description max-w-md text-base leading-[1.8] text-cream/75">
            Conversations that connect everyday realities
            with the decisions, ideas and innovations
            shaping the future of food systems.
          </p>

        </div>

        {/* DYNAMIC ENGAGEMENTS */}

        {engagements.length > 0 ? (

          <div className="mt-14 grid gap-10 md:grid-cols-3 lg:gap-8">

            {engagements.map((event) => (

              <article
                key={event.slug}
                className="engagement-card min-w-0"
              >

                <Link
                  href={`/engagements/${event.slug}`}
                  className="group block transition-transform duration-300 hover:-translate-y-1 active:scale-[0.98] motion-reduce:transform-none"
                >

                  {/* PHOTOGRAPH PERSPECTIVE */}

                  <div className="[perspective:1200px]">

                    <div className="engagement-photo relative aspect-[4/3] overflow-hidden bg-cream/10">

                      {event.image ? (

                        <div className="engagement-image absolute inset-0">

                          <img
                            src={event.image}
                            alt={event.title}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 group-active:scale-105 motion-reduce:transform-none"
                          />

                        </div>

                      ) : (

                        <div className="flex h-full items-center justify-center p-8 text-center font-heading text-2xl font-bold">
                          {event.title}
                        </div>

                      )}

                      {/* YEAR LABEL */}

                      <span className="engagement-year absolute left-3 top-3 z-10 bg-cream px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-forest">
                        {event.year}
                      </span>

                      {/* GALLERY HOVER OVERLAY */}

                      <div className="absolute inset-x-0 bottom-0 z-10 flex translate-y-full items-center justify-between bg-lime px-5 py-4 text-sm font-semibold text-forest transition-transform duration-500 ease-out group-hover:translate-y-0 group-focus-visible:translate-y-0 group-active:translate-y-0">

                        <span>Explore gallery</span>

                        <span
                          aria-hidden="true"
                          className="text-xl"
                        >
                          ↗
                        </span>

                      </div>

                    </div>

                  </div>

                  {/* EVENT INFORMATION */}

                  <div className="overflow-hidden">

                    <div className="engagement-information border-b border-cream/20 pb-6 pt-5 transition-colors duration-300 group-hover:border-lime group-active:border-lime">

                      <p className="text-[10px] font-semibold uppercase tracking-widest text-lime">
                        {event.category}
                      </p>

                      <h3 className="mt-3 text-2xl font-bold leading-tight transition-colors duration-300 group-hover:text-lime group-active:text-lime">
                        {event.title}
                      </h3>

                      <p className="mt-3 text-sm text-cream/80">
                        {event.event}
                      </p>

                      <p className="mt-1 text-xs text-cream/60">
                        {event.location}
                      </p>

                      <div className="mt-6 flex items-center justify-between text-sm font-medium">

                        <span>View engagement</span>

                        <span
                          aria-hidden="true"
                          className="text-xl transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-lime motion-reduce:transform-none"
                        >
                          ↗
                        </span>

                      </div>

                    </div>

                  </div>

                </Link>

              </article>

            ))}

          </div>

        ) : (

          <p className="engagement-empty mt-12 border-t border-cream/20 pt-8 text-sm text-cream/70">
            More engagements coming soon.
          </p>

        )}

        {/* ENGAGEMENT ARCHIVE */}

        <div className="engagement-archive mt-12">

          <Link
            href="/engagements"
            className="group inline-flex min-h-[56px] w-full items-center justify-center gap-5 bg-cream px-8 py-4 text-sm font-semibold text-forest transition-all duration-300 hover:-translate-y-1 hover:bg-lime active:scale-[0.97] active:bg-lime motion-reduce:transform-none sm:w-auto"
          >

            View all engagements

   

          </Link>

        </div>

      </div>

    </section>
  );
}
