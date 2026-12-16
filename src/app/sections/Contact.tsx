import Link from "next/link";
import { showrooms } from "@/lib/locations";
import { showroomPath, showroomStructuredData } from "@/lib/seo";
import ShowroomActions from "../Components/ShowroomActions";

const showroomSchema = {
  "@context": "https://schema.org",
  "@graph": showrooms.map(showroomStructuredData),
};

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 bg-black text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(showroomSchema).replace(/</g, "\\u003c"),
        }}
      />
      <div className="mx-auto max-w-5xl px-6 py-20 text-center">
        <h2 className="text-3xl font-bold sm:text-4xl">
          Visit Our West Tennessee Showrooms
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-gray-300">
          Contact our McKenzie or Union City showroom for current inventory,
          special orders, delivery questions, and financing options subject to
          approval.
        </p>

        <div className="mt-10 grid gap-5 text-left md:grid-cols-2">
          {showrooms.map((showroom) => (
            <article
              id={showroom.slug}
              key={showroom.shortName}
              className="rounded-2xl border border-white/15 bg-white/5 p-6"
            >
              <h3 className="text-xl font-bold text-white">{showroom.name}</h3>

              <p className="mt-2 text-sm text-gray-400">
                {showroom.address}
              </p>

              <dl className="mt-4 space-y-1 text-sm text-gray-300">
                {showroom.hours.map(({ days, hours }) => (
                  <div key={days} className="flex flex-wrap justify-between gap-x-4">
                    <dt>{days}</dt>
                    <dd>{hours}</dd>
                  </div>
                ))}
              </dl>

              <ShowroomActions showroom={showroom} dark />
              <Link href={showroomPath(showroom)} className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-white underline underline-offset-4">
                View {showroom.name}
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
