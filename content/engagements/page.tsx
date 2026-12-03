
import Link from "next/link";
import { getAllEngagements } from "@/lib/engagements";
import EngagementArchive from "./EngagementArchive";

export default function EngagementsPage() {
  const engagements = getAllEngagements();

  return (
    <main className="min-h-screen bg-[#E7E4D8] text-[#073638]">
      <section className="mx-auto max-w-[1440px] px-6 py-16 lg:px-16 lg:py-24">
        <Link
          href="/#engagements"
          className="text-sm opacity-70 hover:opacity-100"
        >
          ← Back to home
        </Link>

        <header className="mt-12 border-b border-[#073638]/20 pb-10">
          <p className="text-xs uppercase tracking-[0.2em]">
            The Food Systems Guy
          </p>

          <h1 className="mt-5 text-5xl font-medium tracking-[-0.05em] md:text-7xl">
            Engagements.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed opacity-75">
            In the room. On the stage. An archive of
            conversations, contributions and connections
            shaping the future of food systems.
          </p>
        </header>

        <EngagementArchive engagements={engagements} />
      </section>
    </main>
  );
}
