
"use client";

import { useState } from "react";
import Link from "next/link";
import type { Engagement } from "@/lib/engagements";

export default function EngagementArchive({
  engagements,
}: {
  engagements: Engagement[];
}) {
  const [selectedYear, setSelectedYear] = useState("All");
  const [selectedCategory, setSelectedCategory] =
    useState("All");

  const years = [
    ...new Set(engagements.map((event) => event.year)),
  ]
    .filter(Boolean)
    .sort((a, b) => Number(b) - Number(a));

  const categories = [
    ...new Set(engagements.map((event) => event.category)),
  ].filter(Boolean).sort();

  const filtered = engagements.filter((event) => {
    return (
      (selectedYear === "All" ||
        event.year === selectedYear) &&
      (selectedCategory === "All" ||
        event.category === selectedCategory)
    );
  });

  const visibleYears = [
    ...new Set(filtered.map((event) => event.year)),
  ];

  return (
    <div className="mt-10">
      <div className="flex flex-wrap items-center justify-between gap-5">
        <div className="flex flex-wrap gap-2">
          {["All", ...years].map((year) => (
            <button
              key={year}
              onClick={() => setSelectedYear(year)}
              aria-pressed={selectedYear === year}
              className={`rounded-full border border-[#073638] px-5 py-2.5 text-sm transition-colors ${
                selectedYear === year
                  ? "bg-[#073638] text-[#F4EDE1]"
                  : "hover:bg-[#073638]/10"
              }`}
            >
              {year === "All" ? "All years" : year}
            </button>
          ))}
        </div>

        <select
          aria-label="Filter by engagement category"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="rounded-full border border-[#073638] bg-transparent px-5 py-3 text-sm"
        >
          <option value="All">All categories</option>

          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <p className="mt-6 text-sm opacity-60">
        {filtered.length} {filtered.length === 1
          ? "engagement"
          : "engagements"}
      </p>

      {visibleYears.map((year) => (
        <section key={year} className="mt-14">
          <div className="flex items-center gap-6">
            <h2 className="text-4xl font-medium tracking-tight">
              {year || "Undated"}
            </h2>
            <div className="h-px flex-1 bg-[#073638]/20" />
          </div>

          <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {filtered
              .filter((event) => event.year === year)
              .map((event) => (
                <Link
                  key={event.slug}
                  href={`/engagements/${event.slug}`}
                  className="group block transition-transform duration-300 hover:-translate-y-2"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-[#073638]">
                    {event.image ? (
                      <img
                        src={event.image}
                        alt={event.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center p-6 text-center text-2xl text-[#F4EDE1]">
                        {event.title}
                      </div>
                    )}
                  </div>

                  <div className="border-b border-[#073638]/20 py-5">
                    <p className="text-xs uppercase tracking-widest opacity-60">
                      {event.category}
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
        </section>
      ))}

      {filtered.length === 0 && (
        <p className="py-16 text-center opacity-60">
          No engagements found.
        </p>
      )}
    </div>
  );
}
