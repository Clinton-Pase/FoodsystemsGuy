
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getAllEngagements,
  getEngagementBySlug,
} from "@/lib/engagements";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import EventGallery from "../EventGallery";

export function generateStaticParams() {
  const engagements = getAllEngagements();

  return engagements.length
    ? engagements.map((event) => ({
        slug: event.slug,
      }))
    : [{ slug: "placeholder" }];
}

export default async function EngagementPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = getEngagementBySlug(slug);

  if (!event) notFound();

  const date = event.date
    ? new Date(event.date).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC",
      })
    : "";

  return (
    <main className="min-h-screen bg-[#E7E4D8] text-[#073638]">
      <section className="mx-auto max-w-6xl px-6 py-16 lg:px-12 lg:py-24">
        <Link
          href="/engagements"
          className="text-sm opacity-70 hover:opacity-100"
        >
          ← Back to engagements
        </Link>

        <header className="mt-12 border-b border-[#073638]/20 pb-10">
          <p className="text-xs uppercase tracking-[0.2em]">
            {event.category}
          </p>

          <h1 className="mt-5 max-w-5xl text-4xl font-medium leading-tight tracking-[-0.05em] md:text-7xl">
            {event.title}
          </h1>

          <p className="mt-5 text-xl opacity-75">
            {event.event}
          </p>

          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm opacity-75">
            {date && <span>{date}</span>}
            {event.location && <span>{event.location}</span>}
            {event.role && <span>{event.role}</span>}
          </div>

          {event.organiser && (
            <p className="mt-4 text-sm opacity-60">
              Organised by {event.organiser}
            </p>
          )}
        </header>

        {event.image && (
          <img
            src={event.image}
            alt={event.title}
            className="mt-10 max-h-[700px] w-full object-cover"
          />
        )}

        <div className="mx-auto mt-12 max-w-3xl">
          <p className="text-xl leading-relaxed">
            {event.description}
          </p>

          {event.content && (
            <article className="mt-8 space-y-6 text-lg leading-relaxed [&_h2]:mt-10 [&_h2]:text-3xl [&_h3]:mt-8 [&_h3]:text-2xl [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_a]:underline [&_img]:w-full">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {event.content}
              </ReactMarkdown>
            </article>
          )}
        </div>

        {event.gallery.length > 0 && (
          <section className="mt-20">
            <h2 className="text-3xl font-medium tracking-tight">
              Event gallery.
            </h2>

            <EventGallery photos={event.gallery} />
          </section>
        )}

        {event.mediaUrl &&
          /^https?:\/\//i.test(event.mediaUrl) && (
          <div className="mt-12">
            <a
              href={event.mediaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex rounded-full bg-[#073638] px-8 py-4 text-sm text-[#F4EDE1] transition-colors hover:bg-[#ccf21f] hover:text-[#073638]"
            >
              Explore event coverage ↗
            </a>
          </div>
        )}

        <footer className="mt-20 border-t border-[#073638]/20 pt-8">
          <Link
            href="/engagements"
            className="text-sm font-medium"
          >
            ← Explore more engagements
          </Link>
        </footer>
      </section>
    </main>
  );
}
