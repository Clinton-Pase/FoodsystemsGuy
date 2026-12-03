
import Image from "next/image";
import { getAllArticles } from "./lib/article";
import Link from "next/link";
import Header from "@/app/component/Header";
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
<Header navigation={navigation} />

      {/* HERO */}

  
<section className="mx-auto grid min-h-[85vh] max-w-[1440px] items-center gap-12 px-6 py-14 md:grid-cols-[1.15fr_1fr] lg:gap-20 lg:px-16 lg:py-16">
  <div className="fade-up">
    <div className="mb-8 flex items-center gap-3">
      <span className="h-2 w-2 rounded-full bg-white" />
      <p className="text-xs uppercase tracking-[0.22em] text-white">
        Food. People. Systems.
      </p>
    </div>

    <h1 className="text-[clamp(4rem,6.6vw,8rem)] font-medium uppercase leading-[0.98] tracking-[-0.065em]">
      Food is more
      <br />
      than what
      <br />
      we eat.
    </h1>

    <p className="mt-8 max-w-[490px] text-base leading-relaxed text-[#d7d9d8] lg:text-lg">
      Exploring the systems, policies and innovations
      shaping how Africa produces, distributes and
      consumes food.
    </p>

    <div className="mt-8 grid grid-cols-2 text-base tracking-tight lg:text-xl">
      <p>+ Food Systems</p>
      <p>+ Agro-Innovation</p>
      <p>+ Sustainability</p>
      <p>+ Public Speaking</p>
    </div>

    <div className="mt-10 flex flex-wrap items-center gap-6 max-[400px]:flex-col max-[400px]:justify-center">
      <a
        href="#insights"
        className="inline-flex min-w-[240px] items-center justify-center bg-[#F4EDE1] px-8 py-5 text-sm font-medium text-[#073638] transition-all duration-300 hover:bg-[#ccf21f] active:scale-[0.98] active:bg-[#ccf21f] focus-visible:bg-[#ccf21f] max-[400px]:w-full lg:text-base"
      >
        Explore my work 
      </a>

      <a
        href="#contact"
        className="border-b-4 border-[#F4EDE1] pb-2 text-sm transition-colors hover:border-[#ccf21f] hover:text-[#ccf21f] active:border-[#ccf21f] active:text-[#ccf21f] lg:text-base"
      >
        Book me to speak
      </a>
    </div>
  </div>

  <div className="fade-up mx-auto w-full max-w-[480px]">
    <div className="relative aspect-square overflow-hidden border border-white/15">
      <Image
        src="/images/home2.jpg"
        alt="Michael Akinsete, The Food Systems Guy"
        fill
        priority
        sizes="(max-width: 768px) 100vw, 480px"
        className="object-cover object-center"
      />
    </div>

    <div className="mt-5 flex items-center justify-between border-b-3 border-white/60 pb-4">
      <div>
        <p className="text-[2rem] font-medium">
          Michael Akinsete
        </p>
        
        <p className="mt-1 text-[1rem] text-[#ccf21f]">
          The Food Systems Guy
        </p>
           <span className="text-[0.7rem] text-[#fafafa]">
        Lagos, Nigeria
      </span>
      </div>

   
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

    {/* About portrait */}
    <div className="group relative mx-auto aspect-square w-full max-w-[480px] overflow-hidden md:mx-0">
      <Image
        src="/images/home.jpg"
        alt="Portrait of Michael Akinsete"
        fill
        sizes="(max-width: 768px) 100vw, 480px"
        className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 group-active:scale-105 motion-reduce:transition-none"
      />
    </div>

    {/* About content */}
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

      <p className="mt-5 leading-relaxed">
        My work sits at the intersection of agriculture,
        technology, infrastructure and development.
        Through entrepreneurship, storytelling and
        public engagement, I explore practical solutions
        to the challenges that shape how we feed
        ourselves.
      </p>

      <p className="mt-5 leading-relaxed">
        As co-founder of Ecotutu, I work to address
        post-harvest losses through accessible cold-chain
        infrastructure. As The Food Systems Guy, I make
        complex food systems conversations more
        accessible and relevant.
      </p>

      {/* Explore engagements button */}
      <a
        href="#engagements"
        className="group mt-8 inline-flex min-w-[260px] items-center justify-center gap-3 bg-[#073638] px-8 py-5 text-sm font-medium text-[#F4EDE1] transition-all duration-300 hover:-translate-y-1 hover:bg-[#ccf21f] hover:text-[#073638] active:scale-[0.97] active:bg-[#ccf21f] active:text-[#073638] focus-visible:bg-[#ccf21f] focus-visible:text-[#073638] max-[400px]:w-full motion-reduce:transition-none lg:text-base"
      >
        Explore my engagements

      
      </a>
    </div>
  </div>
</section>


      {/* INSIGHTS */}

<section
  id="insights"
  className="mx-auto max-w-[1440px] px-6 py-20 lg:px-16 lg:py-28"
>
  <p className="text-base uppercase tracking-[0.3em] text-[#fdffff]">
    Ideas & Perspectives
  </p>

  <div className="mt-5 flex flex-wrap items-end justify-between gap-6">
    <h2 className="max-w-2xl text-[clamp(2.8rem,5vw,4rem)] font-medium leading-tight tracking-[-0.05em] text-white">
      Making sense of the
      systems that feed us.
    </h2>

    <p className="max-w-xs text-[1rem] leading-relaxed text-[#f9fcfb]">
      Conversations, perspectives and ideas about
      the future of food in Africa.
    </p>
  </div>

  {/* Insight cards */}
  <div className="mt-12 grid gap-5 md:grid-cols-3">
    {insights.map((item) => (
      <Link
        key={item.slug}
        href={`/insights/${item.slug}`}
        className="group flex min-h-[340px] cursor-pointer flex-col border border-white/20 p-7 transition-all duration-300 ease-out hover:-translate-y-3 hover:border-[#ccf21f] hover:bg-[#ccf21f]/5 hover:shadow-[0_8px_30px_#ccf21f15] active:scale-[0.98] active:border-[#ccf21f] active:bg-[#ccf21f]/10 focus-visible:border-[#ccf21f] focus-visible:bg-[#ccf21f]/5 motion-reduce:transition-none"
      >
        {/* Article number */}
        <span className="text-5xl font-light tracking-tighter text-[#9DBCB5]/50 transition-colors duration-300 group-hover:text-[#ccf21f] group-active:text-[#ccf21f] group-focus-visible:text-[#ccf21f]">
          {item.number}
        </span>

        {/* Category */}
        <p className="mt-10 text-xs uppercase tracking-widest text-[#9DBCB5] transition-colors duration-300 group-hover:text-[#ccf21f] group-active:text-[#ccf21f]">
          {item.category}
        </p>

        {/* Article title */}
        <h3 className="mt-4 text-2xl font-medium leading-tight tracking-tight transition-colors duration-300 group-hover:text-[#ccf21f] group-active:text-[#ccf21f] group-focus-visible:text-[#ccf21f]">
          {item.title}
        </h3>

        {/* Article description */}
        <p className="mt-4 text-sm leading-relaxed text-[#D3DEDA]">
          {item.description}
        </p>

        {/* Read article */}
        <div className="mt-auto flex items-center justify-between pt-8 text-sm transition-colors duration-300 group-hover:text-[#ccf21f] group-active:text-[#ccf21f] group-focus-visible:text-[#ccf21f]">
          <span>Read article</span>

          <span className="text-xl transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-active:-translate-y-1 group-active:translate-x-1">
            ↗
          </span>
        </div>
      </Link>
    ))}
  </div>

  {/* View all insights button */}
  <div className="mt-12 flex justify-center">
    <Link
      href="/insights"
      className="group inline-flex min-w-[260px] items-center justify-center gap-4 bg-[#F4EDE1] px-8 py-5 text-sm font-medium text-[#073638] transition-all duration-300 hover:-translate-y-1 hover:bg-[#ccf21f] active:scale-[0.97] active:bg-[#ccf21f] focus-visible:bg-[#ccf21f] max-[400px]:w-full motion-reduce:transition-none lg:text-base"
    >
      View all insights

  
    </Link>
  </div>
</section>

      {/* ENGAGEMENTS REPOSITORY */}

<section
  id="engagements"
  className="bg-[#E7E4D8] text-[#073638]"
>
  <div className="mx-auto max-w-[1440px] px-6 py-20 lg:px-16 lg:py-28">

    <p className="text-[1rem]  uppercase tracking-[0.2em]">
       Engagements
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

    {/* Engagement cards */}
    <div className="mt-12 grid gap-6 md:grid-cols-3">
      {engagements.map((event, index) => (
        <Link
          key={event.slug}
          href={`/engagements/${event.slug}`}
          className="group block cursor-pointer transition-all duration-300 ease-out hover:-translate-y-2 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-[#073638] motion-reduce:transition-none"
        >

          {/* Event cover image */}
          <div className="relative aspect-[4/3] overflow-hidden bg-[#073638]">
            {event.image ? (
              <img
                src={event.image}
                alt={event.title}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 group-active:scale-105 motion-reduce:transition-none"
              />
            ) : (
              <div className="flex h-full items-center justify-center p-6 text-center text-2xl text-[#F4EDE1]">
                {event.title}
              </div>
            )}

            {/* Engagement number */}
            <span className="absolute left-4 top-4 bg-[#073638] px-3 py-2 text-xs uppercase tracking-widest text-[#F4EDE1] transition-colors duration-300 group-hover:bg-[#ccf21f] group-hover:text-[#073638] group-active:bg-[#ccf21f] group-active:text-[#073638]">
              Engagement / {String(index + 1).padStart(2, "0")}
            </span>
          </div>

          {/* Event information */}
          <div className="border-b border-[#073638]/20 py-5 transition-colors duration-300 group-hover:border-[#073638] group-active:border-[#073638]">

            <p className="text-xs uppercase tracking-wider opacity-60 transition-opacity duration-300 group-hover:opacity-100 group-active:opacity-100">
              {event.category} · {event.year}
            </p>

            <h3 className="mt-3 text-xl font-medium tracking-tight transition-colors duration-300 group-hover:text-[#526900] group-active:text-[#526900]">
              {event.title}
            </h3>

            <p className="mt-2 text-sm opacity-75">
              {event.event}
            </p>

            <p className="mt-1 text-xs opacity-60">
              {event.location}
            </p>

            {/* View engagement link */}
            <div className="mt-5 flex items-center justify-between text-sm font-medium transition-colors duration-300 group-hover:text-[#526900] group-active:text-[#526900]">
              <span>View engagement</span>

       
            </div>
          </div>
        </Link>
      ))}
    </div>

    {/* Empty state */}
    {engagements.length === 0 && (
      <p className="mt-8 text-sm opacity-60">
        Engagements coming soon.
      </p>
    )}

    {/* View all engagements button */}
    <div className="mt-12 flex justify-center">
      <Link
        href="/engagements"
        className="group inline-flex min-w-[280px] items-center justify-center gap-4 bg-[#073638] px-8 py-5 text-sm font-medium text-[#F4EDE1] transition-all duration-300 hover:-translate-y-1 hover:bg-[#ccf21f] hover:text-[#073638] active:scale-[0.97] active:bg-[#ccf21f] active:text-[#073638] focus-visible:bg-[#ccf21f] focus-visible:text-[#073638] max-[400px]:w-full motion-reduce:transition-none lg:text-base"
      >
        View all engagements

      </Link>
    </div>
  </div>
</section>



      {/* AREAS OF FOCUS */}

      <section className="mx-auto max-w-[1440px] px-6 py-20 lg:px-16 lg:py-28">
        <p className="text-[1rem] uppercase tracking-[0.2em] text-[#f0f7f5]">
           Areas of focus
        </p>

        <h2 className="mt-5 max-w-xl text-4xl font-medium tracking-[-0.05em] lg:text-6xl text-white">
          What drives my work.
        </h2>

        <div className="mt-12">
          {focusAreas.map((area) => (
            <div
              key={area.number}
              className="grid gap-4 border-t border-white/20 py-8 md:grid-cols-[80px_1fr_1fr] text-white md:items-center"
            >
              <span className="text-sm text-[#9DBCB5]">
                / {area.number}
              </span>

              <h3 className="text-2xl font-medium tracking-tight lg:text-3xl">
                {area.title}
              </h3>

              <p className="max-w-md text-[1rem] leading-relaxed text-[#f8f8f8]">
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

    {/* Section label */}
    <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#315B53]">
       Let&apos;s connect
    </p>

    {/* Main heading */}
    <h2 className="mt-6 max-w-5xl text-[clamp(3rem,7vw,7rem)] font-medium leading-[0.98] tracking-[-0.065em] text-[#073638]">
      Let&apos;s talk about
      <br className="hidden md:block" />

      <span className="text-[#f2f8f7]">
        {" "}the future of food.
      </span>
    </h2>

    {/* Supporting text */}
    <p className="mt-8 max-w-xl text-lg leading-relaxed text-[#234D46]">
      Available for speaking engagements, media
      interviews, strategic collaborations and
      conversations that move food systems forward.
    </p>

    {/* Engagement categories */}
    <div className="mt-12 flex flex-wrap gap-4 border-t-2 border-[#073638]/20 pt-8">

      {[
        "Speaking engagements",
        "Media enquiries",
        "Partnerships",
      ].map((item) => (
        <span
          key={item}
          className="inline-flex min-h-[56px] items-center justify-center bg-[#073638] px-7 py-4 text-sm font-medium text-[#F4EDE1] transition-all duration-300 hover:-translate-y-1 hover:bg-[#ccf21f] hover:text-[#073638] active:scale-[0.97] active:bg-[#ccf21f] active:text-[#073638] max-[480px]:w-full motion-reduce:transition-none"
        >
          {item}
        </span>
      ))}

    </div>
  </div>
</section>



{/* FOOTER */}

<footer className="bg-[#073638] text-[#F4EDE1]">
  <div className="mx-auto max-w-[1440px] px-6 py-12 lg:px-16 lg:py-16">

    <div className="flex flex-col justify-between gap-12 md:flex-row md:items-start">

      {/* Brand identity */}
      <div>
        <a
          href="#home"
          aria-label="Return to homepage"
          className="group inline-block overflow-hidden rounded-full"
        >
          <Image
            src="/images/logo.jpeg"
            alt="The Food Systems Guy"
            width={80}
            height={80}
            className="rounded-full transition-transform duration-500 group-hover:scale-110 group-active:scale-95"
          />
        </a>

        <h3 className="mt-5 text-xl font-medium tracking-tight">
          The Food Systems Guy.
        </h3>

        <p className="mt-2 text-sm tracking-wide text-[#9DBCB5]">
          Food. People. Systems.
        </p>
      </div>

      {/* Footer navigation */}
      <nav
        aria-label="Footer navigation"
        className="grid grid-cols-2 gap-x-10 gap-y-6 text-sm md:flex md:flex-wrap md:gap-8"
      >
        {navigation.map((item) => (
          <a
            key={item.name}
            href={item.href}
            className="group relative w-fit py-2 font-medium transition-colors duration-300 hover:text-[#ccf21f] active:text-[#ccf21f] focus-visible:text-[#ccf21f]"
          >
            {item.name}

            <span className="absolute bottom-0 left-0 h-px w-0 bg-[#ccf21f] transition-all duration-300 group-hover:w-full group-active:w-full group-focus-visible:w-full" />
          </a>
        ))}
      </nav>
    </div>

    {/* Footer bottom */}
    <div className="mt-12 flex flex-col gap-6 border-t border-white/15 pt-8 sm:flex-row sm:items-center sm:justify-between">

      <p className="text-xs leading-relaxed text-[#9DBCB5]">
        © 2026 The Food Systems Guy. All rights reserved.
      </p>

      {/* Back to top */}
      <a
        href="#home"
        className="group inline-flex min-w-[160px] items-center justify-center gap-5 border border-[#9DBCB5]/50 px-6 py-4 text-sm font-medium text-[#F4EDE1] transition-all duration-300 hover:-translate-y-1 hover:border-[#ccf21f] hover:bg-[#ccf21f] hover:text-[#073638] active:scale-[0.97] active:border-[#ccf21f] active:bg-[#ccf21f] active:text-[#073638] focus-visible:bg-[#ccf21f] focus-visible:text-[#073638] max-[400px]:w-full"
      >
        Back to top

        <span className="text-lg transition-transform duration-300 group-hover:-translate-y-1 group-active:-translate-y-1">
          ↑
        </span>
      </a>

    </div>
  </div>
</footer>

    </main>
  );
}
