import Link from "next/link";
import { getAllArticles } from "@/app/lib/article";

export default function InsightsPage() {
  const articles = getAllArticles();

  return (
    <main className="min-h-screen bg-[#073638] text-[#F4EDE1]">
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-12 lg:py-24">

        <Link
          href="/"
          className="text-[1rem] text-[#e7e7e7] transition-colors hover:text-[#ccf21f]"
        >
          ← Back to home
        </Link>

        {/* Page heading */}
        <div className="mt-12 border-b-2 border-white/50 pb-10">
          <p className="text-[1rem] uppercase tracking-[0.3em] text-[#ccf21f]">
            The Food Systems Guy
          </p>

          <h1 className="mt-5 text-5xl font-medium tracking-tight md:text-7xl">
            Insights.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#f2f3f3]">
            Perspectives, ideas and conversations on the
            systems shaping the future of food in Africa.
          </p>

          <p className="mt-6 text-sm text-[#9DBCB5]">
            {articles.length} published {articles.length === 1 ? "article" : "articles"}
          </p>
        </div>

        {/* Article grid */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((item, index) => (
            <Link
              key={item.slug}
              href={`/insights/${item.slug}`}
              className="group flex min-h-[340px] flex-col border border-white/20 p-7 transition-all duration-300 ease-out hover:-translate-y-3 hover:border-[#ccf21f] hover:bg-[#ccf21f]/5 hover:shadow-[0_8px_30px_#ccf21f15]"
            >
              <span className="text-5xl font-light tracking-tighter text-[#eaeaea] transition-colors duration-300 group-hover:text-[#ccf21f]">
                {String(index + 1).padStart(2, "0")}
              </span>

              <p className="mt-10 text-xs uppercase tracking-widest text-[#e7e7e7]">
                {item.category}
              </p>

              <h2 className="mt-4 text-2xl font-medium leading-tight tracking-tight transition-colors duration-300 group-hover:text-[#ccf21f]">
                {item.title}
              </h2>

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

        {articles.length === 0 && (
          <p className="mt-12 text-[#9DBCB5]">
            New insights coming soon.
          </p>
        )}

      </section>
    </main>
  );
}