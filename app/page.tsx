
import Image from "next/image";
import { getAllArticles } from "./lib/article";
import Link from "next/link";
import { getAllEngagements } from "@/app/lib/engagement";



const navigation = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Insights", href: "#insights" },
  { name: "Engagements", href: "#engagements" },
  { name: "Contact", href: "#contact" },
];


const engagements = [
  {
    category: "Panel Discussion",
    title: "Climate Risk Management",
    event: "Agricultural Summit Africa",
    location: "Abuja, Nigeria",
    year: "2026",
  },
  {
    category: "Industry Engagement",
    title: "Lagos Food System Nexus",
    event: "Food Systems Development",
    location: "Lagos, Nigeria",
    year: "2026",
  },
  {
    category: "Moderation",
    title: "100 Voices",
    event: "YACNL × One Young World",
    location: "Nigeria",
    year: "2026",
  },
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

const insights = getAllArticles()
  .slice(0, 3)
  .map((article, index) => ({
    ...article,
    number: String(index + 1).padStart(2, "0"),
  }));

export default function Home()

{

  const engagements = getAllEngagements().slice(0, 3);
 
  return (
    <main
      id="home"
      className="min-h-screen bg-[#073638] text-[#F4EDE1]"
    >
      {/* NAVIGATION */}

      <header className="sticky top-0 z-50 border-b border-white/20 bg-[#073638]/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-5 lg:px-16">
          <a href="#home" className="flex items-center gap-3">
            <Image
              src="/images/logo.png"
              alt="The Food Systems Guy logo"
              width={100}
              height={100}
              className="h-12 w-12 rounded-full object-cover"
            />

          </a>

          <nav className="hidden items-center gap-8 text-sm lg:flex">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="transition-colors hover:text-[#ccf21f]"
              >
                {item.name}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className="hidden bg-amber-50 rounded-full border border-[#9DBCB5]/60 px-5 py-3 text-[#073638] text-xs transition-colors hover:bg-[#ccf21f] hover:text-[#073638] lg:block"
          >
            Let&apos;s connect ↗
          </a>

          <details className="group relative lg:hidden">
            <summary className="cursor-pointer list-none text-sm">
              MENU <span className="ml-1">+</span>
            </summary>

            <nav className="absolute right-0 top-10 flex w-52 flex-col gap-5 rounded-lg border border-white/10 bg-[#073638] p-6 shadow-xl">
              {navigation.map((item) => (
                <a key={item.name} href={item.href}>
                  {item.name}
                </a>
              ))}
            </nav>
          </details>
        </div>
      </header>

      {/* HERO */}

      <section className="mx-auto grid min-h-[85vh] max-w-[1440px] items-center gap-12 px-6 py-14 md:grid-cols-[1.15fr_1fr] lg:gap-20 lg:px-16 lg:py-16">
        <div className="fade-up">
          <div className="mb-8 flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-[#fff]" />
            <p className="cursor-pointer text-xs uppercase tracking-[0.22em] text-[#fff]">
              Food. People. Systems.
            </p>
          </div>

          <h1 className=" cursor-pointer text-[clamp(4rem,6.6vw,8rem)] font-medium uppercase leading-[0.98] tracking-[-0.065em]">
            Food is more
            <br />
            than what
            <br />
            we eat.
          </h1>

          <p className="mt-8 max-w-[490px] text-base leading-relaxed cursor-pointer text-[#d7d9d8] lg:text-lg">
            Exploring the systems, policies and innovations
            shaping how Africa produces, distributes and
            consumes food.
          </p>

          <div className="mt-8 grid grid-cols-2 text-base tracking-tight lg:text-xl cursor-pointer">
            <p>+ Food Systems</p>
            <p>+ Agro-Innovation</p>
            <p>+ Sustainability</p>
            <p>+ Public Speaking</p>
          </div>

<div className="mt-10 flex flex-wrap items-center gap-6 max-[400px]:flex-col max-[400px]:justify-center">
  <a
    href="#insights"
    className="rounded-full bg-[#F4EDE1] px-6 py-4 text-sm font-medium text-[#073638] transition-colors hover:bg-[#ccf21f] hover:text-[#073638] lg:text-base"
  >
    Explore my work ↗
  </a>

  <a
    href="#contact"
    className="border-b-4 border-[#F4EDE1] pb-2 text-sm hover:text-[#ccf21f] lg:text-base"
  >
    Book me to speak
  </a>
</div>
        </div>

        <div className="fade-up mx-auto w-full max-w-[480px]">
          <div className="relative aspect-[3/4] overflow-hidden rounded-t-[50%] border border-white/15">
            <Image
              src="/images/home2.jpg"
              alt="Michael Akinsete, The Food Systems Guy"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 480px"
              className="object-cover object-center "
            />
          </div>

          <div className="mt-5 flex items-center justify-between border-b-3 border-white/60 pb-4">
            <div>
              <p className="text-[2rem] font-medium cursor-pointer">
                Michael Akinsete
              </p>
              <p className="mt-1 text-[1rem] text-[#ccf21f] cursor-pointer">
                The Food Systems Guy
              </p>
            </div>

            <span className="text-[0.7rem] cursor-pointer text-[#fafafa]">
              Lagos, Nigeria
            </span>
          </div>
        </div>
      </section>

      {/* CREDENTIALS STRIP */}

      <section className="border-y border-white/25">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-6 px-6 py-8 sm:grid-cols-3 lg:px-16">
          <div>
            <p className="text-xs uppercase tracking-widest text-[#ccf21f]">
              Entrepreneurship
            </p>
            <p className="mt-2 text-lg">
              Co-founder & CMO, Ecotutu
            </p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-widest text-[#ccf21f]">
              Leadership  
            </p>
            <p className="mt-2 text-lg">
              Deputy National Director, WFF Nigeria
            </p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-widest text-[#ccf21f]">
              Recognition
            </p>
            <p className="mt-2 text-lg">
              Agropreneur of the Year 2025
            </p>
          </div>
        </div>
      </section>

      {/* ABOUT */}

      <section
        id="about"
        className="bg-[#F4EDE1] text-[#073638]"
      >
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-6 py-20 md:grid-cols-2 lg:gap-24 lg:px-16 lg:py-28">
          <div className="relative aspect-[4/5] max-w-[480px] overflow-hidden rounded-t-[45%]">
            <Image
              src="/images/home.jpg"
              alt="Portrait of Michael Akinsete"
              fill
              sizes="(max-width: 768px) 100vw, 480px"
              className="object-cover object-center"
            />
          </div>

          <div>
            <p className="mb-6 text-[1rem] font-medium uppercase tracking-[0.2em]">
               About me
            </p>

            <h2 className="text-4xl font-medium leading-[1.05] tracking-[-0.05em] lg:text-6xl">
              Better food systems.
              <br />
              Better lives.
            </h2>

            <p className="mt-8 text-lg leading-relaxed">
              I&apos;m Michael Akinsete, an entrepreneur,
              advocate and public voice exploring how we
              can build more resilient, inclusive and
              sustainable food systems.
            </p>

            <p className="mt-5 leading-relaxed opacity-100">
              My work sits at the intersection of agriculture,
              technology, infrastructure and development.
              Through entrepreneurship, storytelling and
              public engagement, I explore practical solutions
              to the challenges that shape how we feed
              ourselves.
            </p>

            <p className="mt-5 leading-relaxed opacity-100">
              As co-founder of Ecotutu, I work to address
              post-harvest losses through accessible cold-chain
              infrastructure. As The Food Systems Guy, I make
              complex food systems conversations more
              accessible and relevant.
            </p>

            <a
              href="#engagements"
              className="mt-8 inline-block border-b border-[#073638] pb-2 text-sm font-medium hover:text-[#98b905] lg:text-base"
            >
              Explore my engagements ↗
            </a>
          </div>
        </div>
      </section>

      {/* INSIGHTS */}

      <section
        id="insights"
        className="mx-auto max-w-[1440px] cursor-pointer px-6 py-20 lg:px-16 lg:py-28"
      >
        <p className="text-xs uppercase tracking-[0.3em] text-[1rem] text-[#fdffff]">
          Ideas & Perspectives
        </p>

        <div className="mt-5 flex flex-wrap items-end justify-between gap-6">
          <h2 className="max-w-2xl text-[4rem] font-medium leading-tight tracking-[-0.05em]  text-white">
            Making sense of the
            systems that feed us.
          </h2>

          <p className="max-w-xs text-[1rem] leading-relaxed text-[#f9fcfb]">
            Conversations, perspectives and ideas about
            the future of food in Africa.
          </p>
        </div>
<div className="mt-12 grid gap-5 md:grid-cols-3">
  {insights.map((item) => (
    <Link
      key={item.number}
      href={`/insights/${item.slug}`}
      className="group flex min-h-[340px] cursor-pointer flex-col border border-white/20 p-7 transition-all duration-300 ease-out hover:-translate-y-3 hover:border-[#ccf21f] hover:bg-[#ccf21f]/5 hover:shadow-[0_8px_30px_#ccf21f15]"
    >
      <span className="text-5xl font-light tracking-tighter text-[#9DBCB5]/50 transition-colors duration-300 group-hover:text-[#ccf21f]">
        {item.number}
      </span>

      <p className="mt-10 text-xs uppercase tracking-widest text-[#9DBCB5]">
        {item.category}
      </p>

      <h3 className="mt-4 text-2xl font-medium leading-tight tracking-tight transition-colors duration-300 group-hover:text-[#ccf21f]">
        {item.title}
      </h3>

      <p className="mt-4 text-sm leading-relaxed text-[#D3DEDA]">
        {item.description}
      </p>

      <div className="mt-auto flex items-center justify-between pt-8 text-sm transition-colors group-hover:text-[#ccf21f]">
        <span>Read article</span>
        <span className="text-xl transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">
          ↗
        </span>
      </div>
    </Link>
  ))}
</div>

<div className="mt-12 flex justify-center">
  <Link
    href="/insights"
    className="group inline-flex items-center gap-4 rounded-full border border-[#F4EDE1] px-8 py-4 text-sm font-medium transition-all duration-300 hover:border-[#ccf21f] hover:bg-[#ccf21f] hover:text-[#073638]"
  >
    View all insights

    <span className="text-xl transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">
      ↗
    </span>
  </Link>
</div>
      </section>

      {/* ENGAGEMENTS REPOSITORY */}

<section
  id="engagements"
  className="bg-[#E7E4D8] text-[#073638]"
>
  <div className="mx-auto max-w-[1440px] px-6 py-20 lg:px-16 lg:py-28">
    <p className="text-xs uppercase tracking-[0.2em]">
      03 / Engagements
    </p>

    <h2 className="mt-5 text-4xl font-medium leading-tight tracking-[-0.05em] lg:text-6xl">
      In the room.
      <br />
      On the stage.
    </h2>

    <p className="mt-5 max-w-xl leading-relaxed opacity-80">
      An archive of conversations, conferences,
      speaking engagements and contributions to
      the future of food systems.
    </p>

    <div className="mt-12 grid gap-6 md:grid-cols-3">
      {engagements.map((event, index) => (
        <Link
          key={event.slug}
          href={`/engagements/${event.slug}`}
          className="group block transition-transform duration-300 hover:-translate-y-2"
        >
          <div className="relative aspect-[4/3] overflow-hidden bg-[#073638]">
            {event.image ? (
              <img
                src={event.image}
                alt={event.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            ) : (
              <div className="flex h-full items-center justify-center p-6 text-center text-2xl text-[#F4EDE1]">
                {event.title}
              </div>
            )}

            <span className="absolute left-4 top-4 bg-[#073638] px-3 py-2 text-xs uppercase tracking-widest text-[#F4EDE1]">
              Engagement / {String(index + 1).padStart(2, "0")}
            </span>
          </div>

          <div className="border-b border-[#073638]/20 py-5">
            <p className="text-xs uppercase tracking-wider opacity-60">
              {event.category} · {event.year}
            </p>

            <h3 className="mt-3 text-xl font-medium tracking-tight">
              {event.title}
            </h3>

            <p className="mt-2 text-sm opacity-75">
              {event.event}
            </p>

            <p className="mt-1 text-xs opacity-60">
              {event.location}
            </p>

            <div className="mt-5 flex items-center justify-between text-sm">
              <span>View engagement</span>
              <span className="text-xl transition-transform group-hover:-translate-y-1 group-hover:translate-x-1">
                ↗
              </span>
            </div>
          </div>
        </Link>
      ))}
    </div>

    {engagements.length === 0 && (
      <p className="mt-8 text-sm opacity-60">
        Engagements coming soon.
      </p>
    )}

    <div className="mt-12 flex justify-center">
      <Link
        href="/engagements"
        className="inline-flex items-center gap-5 rounded-full border border-[#073638] px-8 py-4 text-sm font-medium transition-colors hover:bg-[#073638] hover:text-[#F4EDE1]"
      >
        View all engagements ↗
      </Link>
    </div>
  </div>
</section>


      {/* AREAS OF FOCUS */}

      <section className="mx-auto max-w-[1440px] px-6 py-20 lg:px-16 lg:py-28">
        <p className="text-xs uppercase tracking-[0.2em] text-[#9DBCB5]">
          04 / Areas of focus
        </p>

        <h2 className="mt-5 max-w-xl text-4xl font-medium tracking-[-0.05em] lg:text-6xl">
          What drives my work.
        </h2>

        <div className="mt-12">
          {focusAreas.map((area) => (
            <div
              key={area.number}
              className="grid gap-4 border-t border-white/20 py-8 md:grid-cols-[80px_1fr_1fr] md:items-center"
            >
              <span className="text-sm text-[#9DBCB5]">
                / {area.number}
              </span>

              <h3 className="text-2xl font-medium tracking-tight lg:text-3xl">
                {area.title}
              </h3>

              <p className="max-w-md text-sm leading-relaxed text-[#D3DEDA]">
                {area.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}

      <section
        id="contact"
        className="bg-[#9DBCB5] text-[#073638]"
      >
        <div className="mx-auto max-w-[1440px] px-6 py-20 lg:px-16 lg:py-28">
          <p className="text-xs uppercase tracking-[0.2em]">
            05 / Let's connect
          </p>

          <h2 className="mt-6 max-w-4xl text-[clamp(3rem,7vw,7rem)] font-medium leading-[0.98] tracking-[-0.065em]">
            Let&apos;s talk about
            the future of food.
          </h2>

          <p className="mt-8 max-w-xl text-lg leading-relaxed">
            Available for speaking engagements, media
            interviews, strategic collaborations and
            conversations that move food systems forward.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <span className="rounded-full border border-[#073638]/40 px-5 py-3 text-sm">
              Speaking engagements
            </span>

            <span className="rounded-full border border-[#073638]/40 px-5 py-3 text-sm">
              Media enquiries
            </span>

            <span className="rounded-full border border-[#073638]/40 px-5 py-3 text-sm">
              Partnerships
            </span>
          </div>
        </div>
      </section>

      {/* FOOTER */}

      <footer className="bg-[#073638]">
        <div className="mx-auto max-w-[1440px] px-6 py-12 lg:px-16">
          <div className="flex flex-wrap items-start justify-between gap-10">
            <div>
              <Image
                src="/images/logo.jpeg"
                alt="The Food Systems Guy"
                width={80}
                height={80}
                className="rounded-full"
              />

              <h3 className="mt-5 text-xl font-medium">
                The Food Systems Guy.
              </h3>

              <p className="mt-2 text-sm text-[#9DBCB5]">
                Food. People. Systems.
              </p>
            </div>

            <nav className="flex flex-wrap gap-6 text-sm">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="hover:text-[#9DBCB5]"
                >
                  {item.name}
                </a>
              ))}
            </nav>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 text-xs text-[#9DBCB5]">
          <p>
  © 2026 The Food Systems Guy. All rights reserved.
</p>

            <a href="#home">Back to top ↑</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
