import Header from "@/components/layout/Header";
import Image from "next/image";

const cars = [
  {
    name: "Mercedes-Benz C-Class",
    year: "2021",
    detail: "AMG Line · Single owner",
    km: "24,000 km",
    fuel: "Petrol",
    transmission: "Automatic",
    price: "₹ 4X,XX,XXX",
    highlight: "Kozhikode registered · Sunroof",
  },
  {
    name: "BMW 3 Series",
    year: "2020",
    detail: "330i M Sport",
    km: "32,500 km",
    fuel: "Petrol",
    transmission: "Automatic",
    price: "₹ 3X,XX,XXX",
    highlight: "M Sport package · Alloy upgrade",
  },
  {
    name: "Audi A6",
    year: "2019",
    detail: "Technology Pack",
    km: "41,000 km",
    fuel: "Petrol",
    transmission: "Automatic",
    price: "₹ 3X,XX,XXX",
    highlight: "Virtual cockpit · Matrix LED",
  },
  {
    name: "Range Rover Evoque",
    year: "2018",
    detail: "HSE Dynamic",
    km: "52,000 km",
    fuel: "Diesel",
    transmission: "Automatic",
    price: "₹ 4X,XX,XXX",
    highlight: "Panoramic roof · AWD",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen text-black pt-20">
      <Header />

      {/* HERO */}
      <section
        id="hero"
        className="relative h-[90vh] w-full flex items-center justify-center"
      >
        <div className="absolute inset-0 -z-10">
          <img
            src="/alf_bg.jpg"
            alt="ALF Cars Hero Background"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="absolute inset-0 bg-black/40" />

        <div className="relative z-10 text-center px-4">
          <p className="text-[11px] uppercase tracking-[0.3em] text-zinc-200">
            Pre-owned Luxury Garage
          </p>

          <h1 className="mt-2 text-4xl font-semibold text-white sm:text-5xl md:text-6xl leading-tight">
            Your next luxury drive<br />
            <span className="font-light text-zinc-200">
              awaits you at ALF Cars
            </span>
          </h1>

          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <a
              href="#services"
              className="rounded-full bg-white px-6 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-black hover:bg-zinc-200"
            >
              View Collection
            </a>

            <a
              href="#contact"
              className="rounded-full border border-white/70 bg-white/10 px-6 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-white backdrop-blur hover:bg-white/20"
            >
              Book a Visit
            </a>
          </div>
        </div>
      </section>

      {/* detail */}
      <section id="detail" className="relative flex min-h-screen items-center bg-white/80">
        {/* subtle background shapes */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -left-40 top-10 h-64 w-64 rounded-full bg-zinc-200/60 blur-3xl" />
          <div className="absolute -right-40 bottom-0 h-72 w-72 rounded-full bg-zinc-300/60 blur-3xl" />
        </div>

        <div className="relative mx-auto flex w-full max-w-7xl flex-col gap-10 px-4 pt-28 pb-16 md:flex-row md:items-center md:justify-between md:px-8">
          {/* Left: Text content */}
          <div className="max-w-xl space-y-6">
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-zinc-500">
              Kozhikode · Pre-Owned Luxury Garage
            </p>

            <h1 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl md:text-5xl">
              Find your next
              <span className="block mt-1">
                <span className="inline-block border-b border-zinc-900 pb-1">
                  certified luxury drive
                </span>
              </span>
            </h1>

            <p className="text-sm md:text-base text-zinc-600 max-w-md">
              Curated selection of inspected, fully documented pre-owned luxury
              cars with transparent history, finance assistance and smooth RC
              transfer.
            </p>

            {/* badges */}
            <div className="flex flex-wrap gap-3 text-[11px] text-zinc-600">
              <span className="rounded-full border border-zinc-300 bg-white px-3 py-1">
                ✅ 150+ point inspection
              </span>
              <span className="rounded-full border border-zinc-300 bg-white px-3 py-1">
                📄 Full service history
              </span>
              <span className="rounded-full border border-zinc-300 bg-white px-3 py-1">
                🤝 Hassle-free documentation
              </span>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#services"
                className="rounded-full bg-black px-6 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-white"
              >
                View collection
              </a>
              <a
                href="#contact"
                className="rounded-full border border-zinc-400 bg-white px-6 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-black"
              >
                Book a visit
              </a>
              <span className="text-[11px] text-zinc-500">
                Open 10:00 AM – 8:00 PM · Chelavur, Kozhikode
              </span>
            </div>
          </div>

          {/* Right: Highlight car card */}
          <div className="w-full max-w-md md:max-w-lg">
            <div className="rounded-3xl border border-zinc-200 bg-white/70 p-4 shadow-[0_18px_60px_rgba(15,23,42,0.18)] backdrop-blur">
              <div className="flex items-center justify-between gap-4 pb-3">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-zinc-500">
                    Featured listing
                  </p>
                  <h2 className="text-sm font-semibold md:text-base">
                    2021 Mercedes-Benz C-Class
                  </h2>
                  <p className="text-xs text-zinc-500">
                    AMG Line · Single owner · 24,000 km
                  </p>
                </div>
                <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-medium text-emerald-700">
                  Available
                </span>
              </div>

              <div className="relative mt-2 overflow-hidden rounded-2xl bg-gradient-to-tr from-zinc-900 via-zinc-800 to-zinc-700">
                <div className="aspect-[16/9] w-full">
                  <div className="flex h-full w-full items-center justify-center text-xs uppercase tracking-[0.2em] text-zinc-300">
                    <img
      src="https://dealerinspire-image-library-prod.s3.us-east-1.amazonaws.com/images/bIw5wE3K800RGkV56uhS1EO8bG4ao1bJBDTepZUg.jpg"
      alt="Featured car"
      className="h-full w-full object-cover"
    />
                  </div>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-3 text-[11px] text-zinc-600">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-zinc-400">
                    Km driven
                  </p>
                  <p className="font-medium text-zinc-800">24,000 km</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-zinc-400">
                    Fuel
                  </p>
                  <p className="font-medium text-zinc-800">Petrol</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-zinc-400">
                    Transmission
                  </p>
                  <p className="font-medium text-zinc-800">Automatic</p>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-zinc-400">
                    Indicative price
                  </p>
                  <p className="text-sm font-semibold text-zinc-900">
                    ₹ 4X,XX,XXX*
                  </p>
                  <p className="text-[10px] text-zinc-400">
                    *Exact pricing on request
                  </p>
                </div>
                <a
                  href="#contact"
                  className="rounded-full border border-zinc-300 bg-white px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-black"
                >
                  Get full details
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COLLECTION / INVENTORY */}
      <section
        id="services"
        className="relative border-t border-zinc-200 bg-white/80"
      >
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-14 md:px-8 md:py-16">
          {/* Header row */}
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-zinc-500">
                Collection
              </p>
              <h2 className="mt-1 text-2xl font-semibold tracking-tight md:text-3xl">
                Curated luxury collection
              </h2>
              <p className="mt-2 max-w-xl text-sm text-zinc-600">
                Every car in our collection is handpicked, inspected and comes
                with transparent history. Explore a snapshot of what&apos;s currently available.
              </p>
            </div>

            {/* Static filter pills (UI only for now) */}
            <div className="flex flex-wrap gap-2 text-[11px]">
              <button className="rounded-full border border-zinc-900 bg-zinc-900 px-3 py-1 text-white">
                All
              </button>
              <button className="rounded-full border border-zinc-300 bg-white px-3 py-1 text-zinc-700">
                Sedans
              </button>
              <button className="rounded-full border border-zinc-300 bg-white px-3 py-1 text-zinc-700">
                SUVs
              </button>
              <button className="rounded-full border border-zinc-300 bg-white px-3 py-1 text-zinc-700">
                Performance
              </button>
            </div>
          </div>

          {/* Grid */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {cars.map((car) => (
              <article
                key={car.name + car.year}
                className="group flex flex-col overflow-hidden rounded-3xl border border-zinc-200 bg-white/80 shadow-sm transition hover:-translate-y-1 hover:shadow-[0_22px_60px_rgba(15,23,42,0.18)]"
              >
                {/* Image placeholder */}
                <div className="relative bg-gradient-to-tr from-zinc-900 via-zinc-800 to-zinc-700">
                  <div className="aspect-[16/9] w-full">
                    <div className="flex h-full w-full items-center justify-center text-[10px] uppercase tracking-[0.2em] text-zinc-300">
                      <img
      src="https://storage.albacars.ae/vehicles/9d94e326-ddee-40cc-9752-1f178c65e465/f2b82b86-c3a2-47c1-8084-102c8a20163e.jpeg?width=1920&quality=50&format=webp"
      alt={car.name}
      className="h-full w-full object-cover"
    />
                    </div>
                  </div>
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-2 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-zinc-900">
                    {car.year}
                  </span>
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col gap-3 px-4 py-4">
                  <div>
                    <h3 className="text-sm font-semibold">{car.name}</h3>
                    <p className="text-xs text-zinc-500">{car.detail}</p>
                  </div>

                  <div className="flex flex-wrap gap-3 text-[11px] text-zinc-600">
                    <span className="rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-1">
                      {car.km}
                    </span>
                    <span className="rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-1">
                      {car.fuel}
                    </span>
                    <span className="rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-1">
                      {car.transmission}
                    </span>
                  </div>

                  <p className="text-[11px] text-zinc-500">{car.highlight}</p>

                  <div className="mt-1 flex items-center justify-between pt-1">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.16em] text-zinc-400">
                        Indicative price
                      </p>
                      <p className="text-sm font-semibold text-zinc-900">
                        {car.price}
                      </p>
                    </div>
                    <a
                      href="#contact"
                      className="rounded-full border border-zinc-300 bg-white px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-black group-hover:bg-black group-hover:text-white"
                    >
                      Enquire
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Note */}
          <p className="text-[11px] text-zinc-500">
            This is a sample showcase. Actual available stock, variants and pricing
            may vary. Contact us on WhatsApp or call for the latest inventory.
          </p>
        </div>
      </section>
    </main>
  );
}
