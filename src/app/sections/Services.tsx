export default function Services() {
  const services = [
    { title: "Special orders", description: "Ask about other fabrics, finishes and mattress sizes, including options beyond the showroom floor." },
    { title: "Local delivery", description: "Call with your ZIP code to check delivery and setup options in West Tennessee." },
    { title: "Financing", description: "Ask either showroom about payment plans and current terms. Financing is subject to approval." },
  ];
  return (
    <section id="services" className="scroll-mt-24 bg-white">
      <div id="why-us" className="mx-auto max-w-6xl px-6 py-14 sm:py-20">
        <h2 className="text-center text-3xl font-bold tracking-tight text-gray-950 sm:text-4xl">Showroom services</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {services.map(service => (
            <article key={service.title} id={service.title === "Financing" ? "promotions" : undefined} className="rounded-2xl border border-stone-200 p-6">
              <div className="mb-4 h-1 w-10 rounded-full bg-red-700" />
              <h3 className="text-xl font-bold text-gray-950">{service.title}</h3>
              <p className="mt-2 leading-relaxed text-gray-600">{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
