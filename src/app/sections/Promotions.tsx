export default function Promotions() {
  return (
    <section id="promotions" aria-labelledby="financing-heading" className="bg-white px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-5 rounded-2xl border border-gray-200 bg-stone-50 p-6 sm:p-8">
        <div>
          <h2 id="financing-heading" className="text-2xl font-bold text-gray-950">Showroom financing</h2>
          <p className="mt-2 text-gray-700">Ask about payment options and current terms. Financing is subject to approval.</p>
        </div>
        <a href="#contact" className="inline-flex min-h-11 items-center font-semibold text-red-700 underline underline-offset-4">Contact a showroom</a>
      </div>
    </section>
  );
}
