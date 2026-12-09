
import Image from "next/image";
import Link from "next/link";
import Header from "@/app/component/Header";
import { getAllArticles } from "./lib/article";
import { getAllEngagements } from "@/app/lib/engagement";

const navigation = [
  { name: "Home", href: "#home" },
  { name: "Insights", href: "#insights" },
  { name: "About", href: "#about" },
  { name: "Engagements", href: "#engagements" },
  { name: "Contact", href: "#contact" },
];

const focusAreas = [
  {
    number: "01",
    title: "Food Systems",
    description:
      "Understanding the interconnected systems that determine how food reaches our tables.",
  },
  {
    number: "02",
    title: "Agricultural Innovation",
    description:
      "Exploring technology, infrastructure and enterprise as drivers of agricultural transformation.",
  },
  {
    number: "03",
    title: "Climate & Sustainability",
    description:
      "Building resilient food systems that work for people, businesses and the planet.",
  },
  {
    number: "04",
    title: "Policy & Development",
    description:
      "Connecting public policy, investment and economic opportunity to everyday realities.",
  },
];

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

const primaryButton =
  "group inline-flex min-h-[56px] items-center justify-center gap-5 bg-forest px-7 py-4 text-sm font-semibold text-cream transition-all duration-300 hover:-translate-y-1 hover:bg-tomato active:scale-[0.97] active:bg-tomato motion-reduce:transform-none";

const editorialLink =
  "group inline-flex w-fit items-center gap-4 border-b border-forest pb-2 text-sm font-semibold transition-colors duration-300 hover:border-tomato hover:text-tomato active:border-tomato active:text-tomato";

const sectionLabel =
  "text-[1.2rem] font-semibold uppercase tracking-[0.22em] text-tomato";

const reveal =
  "motion-safe:supports-[animation-timeline:view()]:animate-[fade-up_linear_both] motion-safe:supports-[animation-timeline:view()]:[animation-timeline:view()] motion-safe:supports-[animation-timeline:view()]:[animation-range:entry_0%_entry_25%]";

export default function Home() {
  const insights = getAllArticles()
    .filter(
      (article) =>
        article.slug !== "testing-the-food-systems-guy" &&
        article.title.trim().toLowerCase() !==
          "testing the food systems guy"
    )
    .slice(0, 3);

  const featuredArticle = insights[0];
  const supportingArticles = insights.slice(1);

  const engagements = getAllEngagements().slice(0, 3);

  return (
    <div
      id="home"
      className="min-h-screen bg-cream text-forest"
    >
      {/* ========================================
          NAVIGATION
      ======================================== */}

      <Header navigation={navigation} />

      <main>
        {/* ========================================
            HERO
        ======================================== */}

        <section className="bg-cream">
          <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-6 pb-20 pt-12 md:grid-cols-[1.2fr_1fr] lg:gap-20 lg:px-16 lg:pb-28 lg:pt-16">

            {/* Hero content */}
            <div className="fade-up">
              <div className="mb-7 flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-tomato" />

                <p className="text-[1.3rem] font-semibold uppercase tracking-[0.22em] text-tomato">
                  Food. People. Systems.
                </p>
              </div>

              <h1 className="max-w-[800px] font-heading text-[clamp(3.5rem,6.8vw,7.5rem)] font-bold leading-[0.95] tracking-[-0.065em]">
                Food is more than what we{" "}
                <span className="text-tomato">eat.</span>
              </h1>

              <p className="mt-8 max-w-[550px] text-base leading-[1.85] text-forest/85 lg:text-lg">
                I&apos;m Michael Akinsete, The Food Systems Guy.
                I follow the journey of food across Nigeria and
                Africa to explain why it costs what it costs,
                who earns a living from it, and what we can do
                better.
              </p>

              {/* Hero actions */}
              <div className="mt-9 flex flex-col items-start gap-6 sm:flex-row sm:flex-wrap sm:items-center">

                <a
                  href="#insights"
                  className={`${primaryButton} w-full sm:w-auto`}
                >
                  Explore my insights

                </a>

                <a
                  href="#contact"
                  className={editorialLink}
                >
                  Book me to speak

        
                </a>
              </div>
            </div>

            {/* Hero portrait */}
            <div className="fade-up delay-200 mx-auto w-full max-w-[500px]">

              <div className="group relative aspect-[4/5] overflow-hidden rounded-t-[50%] bg-forest/10">
                <Image
                  src="/images/about.jpg"
                  alt="Michael Akinsete, The Food Systems Guy"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 500px"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 group-active:scale-105 motion-reduce:transform-none"
                />
              </div>

              {/* Portrait caption */}
              <div className="mt-5 flex flex-wrap items-end justify-between gap-3 border-b border-forest/20 pb-5">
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

        {/* ========================================
            FEATURED INSIGHTS
        ======================================== */}

        <section
          id="insights"
          className="bg-ivory"
        >
          <div className="mx-auto max-w-[1440px] px-6 py-20 lg:px-16 lg:py-28">

            {/* Section heading */}
            <div className={`${reveal} flex flex-wrap items-end justify-between gap-6`}>
              <div>
                <p className={sectionLabel}>
                  Ideas & Perspectives
                </p>

                <h2 className="mt-4 max-w-3xl text-[clamp(2.8rem,5vw,5rem)] font-bold leading-[1.02] tracking-[-0.055em]">
                  Making sense of the systems that feed us.
                </h2>
              </div>

              <Link
                href="/insights"
                className={editorialLink}
              >
                All insights
           
              </Link>
            </div>

            {/* Featured article */}
            {featuredArticle ? (
              <article className={`${reveal} mt-12 border-y border-forest/15 py-8 lg:mt-16 lg:py-10`}>

                <Link
                  href={`/insights/${featuredArticle.slug}`}
                  className="group grid items-center gap-8 transition-transform duration-300 active:scale-[0.99] md:grid-cols-[1.25fr_1fr] lg:gap-16"
                >
                  {/* Featured cover */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-cream lg:aspect-[16/11]">

                    {featuredArticle.image ? (
                      <img
                        src={featuredArticle.image}
                        alt={featuredArticle.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 group-active:scale-105"
                      />
                    ) : (
                      <div className="flex h-full flex-col justify-between bg-forest p-8 text-cream lg:p-12">
                        <p className="text-xs uppercase tracking-[0.2em] text-lime">
                          The Food Systems Guy
                        </p>

                        <p className="font-heading text-3xl font-bold leading-tight lg:text-5xl">
                          {featuredArticle.title}
                        </p>

                        <p className="text-xs text-cream/70">
                          Food. People. Systems.
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Featured article content */}
                  <div>
                    <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">
                      Latest insight
                    </p>

                    <p className="text-xs font-semibold uppercase tracking-wider text-tomato">
                      {featuredArticle.category}
                    </p>

                    <h3 className="mt-4 text-[clamp(2rem,3.8vw,3.8rem)] font-bold leading-[1.05] tracking-[-0.045em] transition-colors duration-300 group-hover:text-tomato group-active:text-tomato">
                      {featuredArticle.title}
                    </h3>

                    <p className="mt-5 max-w-lg text-base leading-relaxed text-muted">
                      {featuredArticle.description}
                    </p>

                    <div className="mt-8 flex w-fit items-center gap-5 border-b border-forest pb-2 text-sm font-semibold transition-colors duration-300 group-hover:border-tomato group-hover:text-tomato group-active:text-tomato">
                      Read the article

      
                    </div>
                  </div>
                </Link>
              </article>
            ) : (
              <div className="mt-12 border-y border-forest/15 py-12">
                <p className="font-heading text-3xl font-bold">
                  More perspectives coming soon.
                </p>

                <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
                  Exploring the stories, ideas and systems behind
                  the food we eat.
                </p>
              </div>
            )}

            {/* Supporting articles */}
            {supportingArticles.length > 0 && (
              <div className="mt-12">

                <p className="mb-7 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">
                  More perspectives
                </p>

                <div className="grid gap-10 md:grid-cols-2 lg:gap-14">
                  {supportingArticles.map((article) => (
                    <article
                      key={article.slug}
                      className={reveal}
                    >
                      <Link
                        href={`/insights/${article.slug}`}
                        className="group grid h-full gap-5 border-b border-forest/15 pb-8 transition-transform duration-300 active:scale-[0.98] sm:grid-cols-[150px_1fr] lg:grid-cols-[180px_1fr]"
                      >
                        {article.image ? (
                          <div className="aspect-[4/3] overflow-hidden bg-cream sm:aspect-square">
                            <img
                              src={article.image}
                              alt={article.title}
                              loading="lazy"
                              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 group-active:scale-105"
                            />
                          </div>
                        ) : (
                          <div className="flex aspect-[4/3] items-center justify-center bg-cream p-5 sm:aspect-square">
                            <span className="font-heading text-2xl font-bold text-tomato">
                              FSG.
                            </span>
                          </div>
                        )}

                        <div>
                          <p className="text-[10px] font-semibold uppercase tracking-wider text-tomato">
                            {article.category}
                          </p>

                          <h3 className="mt-3 text-2xl font-bold leading-tight transition-colors duration-300 group-hover:text-tomato group-active:text-tomato">
                            {article.title}
                          </h3>

                          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">
                            {article.description}
                          </p>

                          <p className="mt-4 text-xs font-semibold transition-colors duration-300 group-hover:text-tomato group-active:text-tomato">
                            Read article 
                          </p>
                        </div>
                      </Link>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* ========================================
            ABOUT MICHAEL
        ======================================== */}

        <section
          id="about"
          className="bg-cream"
        >
          <div className="mx-auto max-w-[1440px] px-6 py-20 lg:px-16 lg:py-28">

            <div className="grid items-start gap-12 md:grid-cols-[0.9fr_1.1fr] lg:gap-24">

              {/* Award photograph */}
              <div className={`${reveal} mx-auto w-full max-w-[500px]`}>
                <div className="group relative aspect-[4/5] overflow-hidden bg-forest/10">
                  <Image
                    src="/images/home2.jpg"
                    alt="Michael Akinsete receiving professional recognition"
                    fill
                    sizes="(max-width: 768px) 100vw, 500px"
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-105 group-active:scale-105"
                  />
                </div>

                <div className="mt-5 border-l-2 border-tomato pl-4">
                  <p className="font-heading text-xl font-bold">
                    Agropreneur of the Year, 2025
                  </p>

                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    Netherlands Consulate in Nigeria
                  </p>
                </div>
              </div>

              {/* Personal story */}
              <div className={reveal}>
                <p className={sectionLabel}>
                  The person behind the perspective
                </p>

                <h2 className="mt-5 max-w-2xl text-[clamp(2.8rem,5.5vw,5.5rem)] font-bold leading-[0.98] tracking-[-0.055em]">
                  It started with my mum&apos;s{" "}
                  <span className="text-tomato">
                    tomatoes.
                  </span>
                </h2>

                <p className="mt-8 text-lg font-medium leading-relaxed lg:text-xl">
                  Growing up, I watched my mum buy{" "}
                  <em>esa</em> — tomatoes that were already
                  going bad — because that was what we could
                  afford.
                </p>

                <div className="mt-6 space-y-5 text-base leading-[1.85] text-forest/80">
                  <p>
                    Years later, I stood with farmers who had
                    done everything right, only to watch their
                    harvest spoil before it could reach the
                    market.
                  </p>

                  <p>
                    These experiences showed me that food is
                    about much more than production. It is
                    about access, infrastructure, livelihoods
                    and dignity.
                  </p>

                  <p>
                    That understanding shaped my journey into
                    entrepreneurship and my work as co-founder
                    and Chief Marketing Officer of Ecotutu,
                    where we address post-harvest losses through
                    accessible cold-chain infrastructure.
                  </p>

                  <p>
                    Today, as The Food Systems Guy, I explore
                    the systems, policies and innovations that
                    shape how we produce, distribute and consume
                    food across Nigeria and Africa.
                  </p>
                </div>

                <a
                  href="#engagements"
                  className={`${editorialLink} mt-8`}
                >
                  Explore my engagements

                
                </a>
              </div>
            </div>

            {/* Professional credentials */}
            <div className="mt-16 grid gap-8 border-t border-forest/20 pt-10 sm:grid-cols-3 lg:mt-24">
              {credentials.map((credential) => (
                <div
                  key={credential.label}
                  className={reveal}
                >
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-tomato">
                    {credential.label}
                  </p>

                  <h3 className="mt-3 text-xl font-bold leading-tight lg:text-2xl">
                    {credential.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {credential.organisation}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================
            SPEAKING & ENGAGEMENTS
        ======================================== */}

        <section
          id="engagements"
          className="bg-forest text-cream"
        >
          <div className="mx-auto max-w-[1440px] px-6 py-20 lg:px-16 lg:py-28">

            <div className={`${reveal} grid items-end gap-6 md:grid-cols-[1.2fr_0.8fr] lg:gap-16`}>
              <div>
                <p className="text-[1.2rem] font-semibold uppercase tracking-[0.22em] text-lime">
                  Speaking & Engagements
                </p>

                <h2 className="mt-5 max-w-3xl text-[clamp(3rem,6vw,6rem)] font-bold leading-[0.98] tracking-[-0.055em]">
                  From the market
                  <br />
                  to the stage.
                </h2>
              </div>

              <p className="max-w-md text-base leading-[1.8] text-cream/75">
                Conversations that connect everyday realities
                with the decisions, ideas and innovations
                shaping the future of food systems.
              </p>
            </div>

            {/* Dynamic engagements */}
            {engagements.length > 0 ? (
              <div className="mt-14 grid gap-10 md:grid-cols-3 lg:gap-8">

                {engagements.map((event) => (
                  <article
                    key={event.slug}
                    className={reveal}
                  >
                    <Link
                      href={`/engagements/${event.slug}`}
                      className="group block transition-transform duration-300 hover:-translate-y-1 active:scale-[0.98]"
                    >
                      {/* Event cover */}
                      <div className="relative aspect-[4/3] overflow-hidden bg-cream/10">
                        {event.image ? (
                          <img
                            src={event.image}
                            alt={event.title}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 group-active:scale-105"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center p-8 text-center font-heading text-2xl font-bold">
                            {event.title}
                          </div>
                        )}

                        <span className="absolute left-3 top-3 bg-cream px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-forest">
                          {event.year}
                        </span>
                      </div>

                      {/* Event information */}
                      <div className="border-b border-cream/20 pb-6 pt-5 transition-colors duration-300 group-hover:border-lime group-active:border-lime">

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

                
                        </div>
                      </div>
                    </Link>
                  </article>
                ))}
              </div>
            ) : (
              <p className="mt-12 border-t border-cream/20 pt-8 text-sm text-cream/70">
                More engagements coming soon.
              </p>
            )}

            {/* Engagement archive */}
            <div className="mt-12">
              <Link
                href="/engagements"
                className="group inline-flex min-h-[56px] w-full items-center justify-center gap-5 bg-cream px-8 py-4 text-sm font-semibold text-forest transition-all duration-300 hover:-translate-y-1 hover:bg-lime active:scale-[0.97] active:bg-lime sm:w-auto"
              >
                View all engagements

              </Link>
            </div>
          </div>
        </section>

        {/* ========================================
            AREAS OF FOCUS
        ======================================== */}

        <section
          id="focus"
          className="bg-ivory"
        >
          <div className="mx-auto grid max-w-[1440px] gap-12 px-6 py-20 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20 lg:px-16 lg:py-28">

            <div className={reveal}>
              <p className={sectionLabel}>
                Areas of focus
              </p>

              <h2 className="mt-5 max-w-xl text-[clamp(3rem,5vw,5rem)] font-bold leading-[1.02] tracking-[-0.055em]">
                What drives my{" "}
                <span className="text-tomato">work.</span>
              </h2>

              <p className="mt-6 max-w-sm text-base leading-relaxed text-muted">
                Looking beyond the plate to understand the
                people, infrastructure and decisions that
                shape our food systems.
              </p>
            </div>

            <div>
              {focusAreas.map((area) => (
                <div
                  key={area.number}
                  className={`${reveal} grid grid-cols-[40px_1fr] gap-4 border-t border-forest/15 py-7 last:border-b lg:grid-cols-[55px_1fr] lg:py-9`}
                >
                  <span className="pt-1 text-xs font-semibold tracking-widest text-tomato">
                    {area.number}
                  </span>

                  <div>
                    <h3 className="text-2xl font-bold tracking-tight lg:text-3xl">
                      {area.title}
                    </h3>

                    <p className="mt-3 max-w-lg text-sm leading-[1.8] text-muted lg:text-base">
                      {area.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================
            CONTACT
        ======================================== */}

        <section
          id="contact"
          className="bg-cream"
        >
          <div className="mx-auto max-w-[1440px] px-6 py-20 lg:px-16 lg:py-28">

            <div className={`${reveal} border-t border-forest/20 pt-12 lg:pt-16`}>

              <p className={sectionLabel}>
                Let&apos;s connect
              </p>

              <h2 className="mt-6 max-w-5xl text-[clamp(3.2rem,7vw,7rem)] font-bold leading-[0.98] tracking-[-0.06em]">
                Let&apos;s talk about
                <br className="hidden md:block" />
                {" "}
                <span className="text-tomato">
                  the future of food.
                </span>
              </h2>

              <div className="mt-8 grid gap-10 md:grid-cols-2 lg:gap-20">

                <p className="max-w-xl text-base leading-[1.85] text-forest/80 lg:text-lg">
                  Available for speaking engagements, media
                  interviews, strategic collaborations and
                  conversations that move food systems forward.
                </p>

                <div className="flex flex-col">
                  {[
                    "Speaking engagements",
                    "Media enquiries",
                    "Partnerships",
                  ].map((item) => (
                    <div
                      key={item}
                      className="border-b border-forest/15 py-4 first:pt-0"
                    >
                      <span className="font-heading text-xl font-semibold lg:text-2xl">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ========================================
          FOOTER
      ======================================== */}

      <footer className="border-t border-forest/15 bg-ivory text-forest">
        <div className="mx-auto max-w-[1440px] px-6 py-12 lg:px-16 lg:py-16">

          <div className="flex flex-col justify-between gap-12 md:flex-row md:items-start">

            {/* Brand identity */}
            <div>
              <a
                href="#home"
                aria-label="Return to homepage"
                className="group inline-block"
              >
                <Image
                  src="/images/logo.png"
                  alt="The Food Systems Guy"
                  width={140}
                  height={140}
                  className="h-auto w-[110px] object-contain transition-transform duration-300 group-hover:scale-105 group-active:scale-95"
                />
              </a>

              <h3 className="mt-5 font-heading text-2xl font-bold">
                The Food Systems Guy.
              </h3>

              <p className="mt-2 text-sm font-medium text-tomato">
                Food. People. Systems.
              </p>
            </div>

            {/* Footer navigation */}
            <nav
              aria-label="Footer navigation"
              className="grid grid-cols-2 gap-x-10 gap-y-5 text-sm font-medium md:flex md:flex-wrap md:gap-8"
            >
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="group relative w-fit py-2 transition-colors duration-300 hover:text-tomato active:text-tomato"
                >
                  {item.name}

                  <span className="absolute bottom-0 left-0 h-px w-0 bg-tomato transition-all duration-300 group-hover:w-full group-active:w-full" />
                </a>
              ))}
            </nav>
          </div>

          {/* Footer bottom */}
          <div className="mt-12 flex flex-col gap-6 border-t border-forest/15 pt-7 sm:flex-row sm:items-center sm:justify-between">

            <p className="text-xs leading-relaxed text-muted">
              © 2026 The Food Systems Guy. All rights reserved.
            </p>

            <a
              href="#home"
              className="group inline-flex w-fit items-center justify-center gap-4 border border-forest/30 px-6 py-3 text-xs font-semibold transition-all duration-300 hover:border-forest hover:bg-forest hover:text-cream active:scale-[0.97] active:bg-forest active:text-cream"
            >
              Back to top

              <span
                aria-hidden="true"
                className="text-lg transition-transform duration-300 group-hover:-translate-y-1 group-active:-translate-y-1"
              >
                ↑
              </span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
