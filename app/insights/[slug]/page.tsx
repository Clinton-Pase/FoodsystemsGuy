import Link from "next/link";
import { notFound } from "next/navigation";
import { insights } from "../../data/insight";

export function generateStaticParams() {
  return insights.map((item) => ({
    slug: item.slug,
  }));
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const article = insights.find((item) => item.slug === slug);

  if (!article) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#073638] text-[#F4EDE1]">
      <div className="mx-auto max-w-4xl px-6 py-16 lg:px-12 lg:py-24">

        {/* Back navigation */}
        <Link
          href="/#insights"
          className="inline-flex items-center gap-2 text-sm text-[#f6f6f6] transition-colors hover:text-[#ccf21f]"
        >
          ← Back to insights
        </Link>

        {/* Article header */}
        <header className="mt-12 border-b-2 border-white/50 pb-10">
          <p className="text-lg uppercase tracking-widest text-[#ccf21f]">
            {article.category}
          </p>

          <h1 className="mt-6 text-4xl font-medium leading-tight tracking-tight md:text-6xl">
            {article.title}
          </h1>

          <p className="mt-6 text-lg leading-relaxed text-[#e3e7e6]">
            {article.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-[#D3DEDA]">
            <span>By {article.author}</span>

            {article.date && <span>· {article.date}</span>}

            {article.readTime && (
              <span>· {article.readTime}</span>
            )}
          </div>
        </header>

        {/* Article cover image */}
        {article.image && (
          <img
            src={article.image}
            alt={article.title}
            className="mt-10 aspect-video w-full object-cover"
          />
        )}

        {/* Article content */}
        <article className="mt-12 space-y-6 text-lg leading-[1.9] text-[#D3DEDA]">
          {article.content.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </article>

        {/* Article footer */}
        <footer className="mt-16 border-t-2 border-white/50 pt-8">
          <p className="text-xs uppercase tracking-widest text-[#ccf21f]">
            The Food Systems Guy
          </p>

          <Link
            href="/#insights"
            className="mt-6 inline-block rounded-full bg-[#F4EDE1] px-6 py-4 text-sm font-medium text-[#073638] transition-colors hover:bg-[#ccf21f]"
          >
            Explore more insights ↗
          </Link>
        </footer>

      </div>
    </main>
  );
}