import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllArticles, getArticleBySlug } from "../../lib/article";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export function generateStaticParams() {
  return getAllArticles().map((article) => ({
    slug: article.slug,
  }));
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#073638] text-[#F4EDE1]">
      <div className="mx-auto max-w-4xl px-6 py-16 lg:px-12 lg:py-24">

        {/* Back navigation */}
        <Link
          href="/insights"
          className="inline-flex items-center gap-2 text-sm text-[#9DBCB5] transition-colors hover:text-[#ccf21f]"
        >
          ← Back to insights
        </Link>

        {/* Article header */}
        <header className="mt-12 border-b border-white/20 pb-10">
          <p className="text-xs uppercase tracking-widest text-[#ccf21f]">
            {article.category}
          </p>

          <h1 className="mt-6 text-4xl font-medium leading-tight tracking-tight md:text-6xl">
            {article.title}
          </h1>

          <p className="mt-6 text-lg leading-relaxed text-[#9DBCB5]">
            {article.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-[#D3DEDA]">
            <span>By {article.author}</span>

            {article.date && (
              <span>
                · {new Date(article.date).toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                  timeZone: "Africa/Lagos",
                })}
              </span>
            )}

            {article.readTime && (
              <span>· {article.readTime}</span>
            )}
          </div>
        </header>

        {/* Cover image */}
        {article.image && (
          <img
            src={article.image}
            alt={article.title}
            className="mt-10 aspect-video w-full object-cover"
          />
        )}

        {/* Article content */}
        <article className="mt-12 space-y-6 text-lg leading-[1.9] text-[#D3DEDA]
          [&_h1]:mt-10 [&_h1]:text-4xl
          [&_h2]:mt-10 [&_h2]:text-3xl
          [&_h3]:mt-8 [&_h3]:text-2xl
          [&_h2]:text-[#F4EDE1]
          [&_h3]:text-[#F4EDE1]
          [&_strong]:text-[#F4EDE1]
          [&_a]:text-[#ccf21f] [&_a]:underline
          [&_ul]:list-disc [&_ul]:pl-6
          [&_ol]:list-decimal [&_ol]:pl-6
          [&_li]:mb-2
          [&_blockquote]:border-l-4
          [&_blockquote]:border-[#ccf21f]
          [&_blockquote]:pl-6
          [&_blockquote]:italic
          [&_img]:my-8 [&_img]:w-full
          [&_table]:w-full
          [&_td]:border [&_td]:border-white/20 [&_td]:p-3
          [&_th]:border [&_th]:border-white/20 [&_th]:p-3
          overflow-x-auto"
        >
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {article.content}
          </ReactMarkdown>
        </article>

        {/* Article footer */}
        <footer className="mt-16 border-t border-white/20 pt-8">
          <p className="text-xs uppercase tracking-widest text-[#9DBCB5]">
            The Food Systems Guy
          </p>

          <Link
            href="/insights"
            className="mt-6 inline-block rounded-full bg-[#F4EDE1] px-6 py-4 text-sm font-medium text-[#073638] transition-colors hover:bg-[#ccf21f]"
          >
            Explore more insights ↗
          </Link>
        </footer>

      </div>
    </main>
  );
}