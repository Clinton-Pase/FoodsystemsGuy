
import Image from "next/image";
import Link from "next/link";
import Header from "@/app/component/Header";
import { getAllArticles } from "./lib/article";
import { getAllEngagements } from "@/app/lib/engagement";
import Focus from "@/app/component/Focus";
import Hero from "@/app/component/Hero";
import SlideReveal from "@/app/component/SlideReveal";
import About from "@/app/component/About";
import Engagements from "@/app/component/Engagements";
import Contact from "@/app/component/Contact";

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

       <Hero />

        {/* ========================================
            FEATURED INSIGHTS
        ======================================== */}

       
<section
  id="insights"
  className="overflow-hidden bg-ivory"
>
  <div className="mx-auto max-w-[1440px] px-6 py-20 lg:px-16 lg:py-28">

    {/* Section heading */}

    <div className="flex flex-wrap items-end justify-between gap-6">

      <div>

        <SlideReveal>
          <p className={sectionLabel}>
            Ideas & Perspectives
          </p>
        </SlideReveal>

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

      <About />
        {/* ========================================
            SPEAKING & ENGAGEMENTS
        ======================================== */}

{/* Speaking & Engagements */}

<Engagements engagements={engagements} />

        {/* ========================================
            AREAS OF FOCUS
        ======================================== */}

{/* Areas of focus */}

<Focus focusAreas={focusAreas} />
        {/* ========================================
            CONTACT
        ======================================== */}

      <Contact />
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
      {/* Footer navigation */}

<nav
  aria-label="Footer navigation"
  className="grid grid-cols-2 gap-x-10 gap-y-5 text-sm font-medium md:flex md:flex-wrap md:gap-8"
>
  {navigation.map((item) => (
    <a
      key={item.name}
      href={item.href}
      className="group relative w-fit py-2 transition-all duration-300 hover:-translate-y-1 hover:text-tomato active:text-tomato focus-visible:text-tomato motion-reduce:transform-none"
    >
      {item.name}

      <span
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-tomato transition-transform duration-300 ease-out group-hover:scale-x-100 group-active:scale-x-100 group-focus-visible:scale-x-100"
      />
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
  className="group relative isolate inline-flex w-fit items-center justify-center gap-4 overflow-hidden border border-forest/30 px-6 py-3 text-xs font-semibold transition-colors duration-300 hover:border-tomato hover:text-cream active:border-tomato active:text-cream focus-visible:border-tomato focus-visible:text-cream"
>
  <span
    aria-hidden="true"
    className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-tomato transition-transform duration-300 ease-out group-hover:scale-y-100 group-active:scale-y-100 group-focus-visible:scale-y-100"
  />

  Back to top

  <span
    aria-hidden="true"
    className="text-lg transition-transform duration-300 group-hover:-translate-y-1.5 group-active:-translate-y-1.5 motion-reduce:transform-none"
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
