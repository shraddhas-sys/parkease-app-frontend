"use client";

import Link from "next/link";
import { useState } from "react";

interface HubSpot {
  id: string;
  title: string;
  location: string;
  rate: string;
  rating: string;
  description: string;
  image: string;
}

const HUBS: HubSpot[] = [
  {
    id: "central-city-hub",
    title: "Central City Hub",
    location: "Durbar Marg / New Road, Kathmandu",
    rate: "Rs. 150/hr",
    rating: "4.9",
    description:
      "Secure underground smart parking space right at the heart of the commercial hub.",
    image: encodeURI("/images/first one.png"),
  },
  {
    id: "metro-plaza-parking",
    title: "Metro Plaza Parking",
    location: "Thamel, Kathmandu",
    rate: "Rs. 120/hr",
    rating: "4.8",
    description:
      "Multi-level automated parking facility with 24/7 surveillance and EV charging ports.",
    image: encodeURI("/images/register page image.jpg"),
  },
  {
    id: "airport-express-bay",
    title: "Airport Express Bay",
    location: "Sinamangal, Kathmandu",
    rate: "Rs. 100/hr",
    rating: "4.7",
    description:
      "Spacious open-air secure parking lot with instant digital slot booking and easy access.",
    image: encodeURI("/images/last one.png"),
  },
];

export default function HomePage() {
  const [location, setLocation] = useState("Kathmandu");
  const [vehicleType, setVehicleType] = useState("Car");
  const [rateFilter, setRateFilter] = useState("Rs. 150/hr");
  const [activeSlide, setActiveSlide] = useState(0);

  return (
    <div className="min-h-screen bg-white text-[#052430] flex flex-col">
      {/* Top Navbar + Hero Section */}
      <div className="bg-[#052430] text-white pb-16 sm:pb-20">
        <header className="mx-auto w-full max-w-[1140px] px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-8 sm:gap-12">
            <Link href="/" className="flex items-center shrink-0">
              <img
                src="/images/logo.png"
                alt="ParkEase"
                className="h-7 w-auto object-contain"
              />
            </Link>

            <nav className="hidden md:flex items-center gap-7 text-xs text-[#9cb3bd]">
              <Link href="/" className="text-white font-medium">
                Home
              </Link>
              <a href="#most-viewed" className="hover:text-white transition">
                Explore Slots
              </a>
              <a href="#why-choose" className="hover:text-white transition">
                How it works
              </a>
              <a href="#why-choose" className="hover:text-white transition">
                Features
              </a>
            </nav>
          </div>

          <Link
            href="/login"
            className="rounded-full bg-[#123c4c] hover:bg-[#184c60] px-4 py-1.5 text-xs font-medium text-white transition"
          >
            Try Now
          </Link>
        </header>

        <section className="mx-auto w-full max-w-[1140px] px-4 sm:px-6 pt-6 sm:pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <h1 className="text-3xl sm:text-[40px] font-bold leading-[1.14] tracking-tight text-white">
              Finding Your Parking Space Is simple
            </h1>
            <p className="mt-4 text-xs sm:text-[13px] leading-relaxed text-[#9cb3bd] max-w-md">
              ParkEase is your go to destination for finding the perfect parking
              space to suit your needs. With thousands of verified parking spots
              across major hubs and cities.
            </p>

            <div className="mt-6">
              <a
                href="#most-viewed"
                className="inline-flex items-center gap-1.5 rounded bg-[#0c3342] hover:bg-[#114254] px-4 py-2 text-xs font-medium text-slate-200 transition"
              >
                <span>Explore Slots</span>
                <span aria-hidden="true">-&gt;</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-xl bg-[#0c3342] shadow-2xl">
              <img
                src={encodeURI("/images/home page image.png")}
                alt="Modern smart parking structure"
                className="h-56 sm:h-[275px] w-full object-cover"
              />
            </div>
          </div>
        </section>
      </div>

      {/* Floating Search Pill */}
      <div className="mx-auto w-full max-w-[820px] px-4 -mt-7 relative z-10">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            document
              .getElementById("most-viewed")
              ?.scrollIntoView({ behavior: "smooth" });
          }}
          className="rounded-full bg-white shadow-[0_12px_32px_rgba(5,36,48,0.14)] px-5 sm:px-7 py-2.5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3"
        >
          <div className="grid grid-cols-3 gap-4 flex-1">
            <label className="flex flex-col cursor-pointer">
              <span className="text-[10px] text-slate-400">Location</span>
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="bg-transparent text-xs font-semibold text-[#052430] focus:outline-none cursor-pointer"
              >
                <option value="Kathmandu">Kathmandu</option>
                <option value="Lalitpur">Lalitpur</option>
                <option value="Bhaktapur">Bhaktapur</option>
              </select>
            </label>

            <label className="flex flex-col cursor-pointer border-l border-slate-200 pl-3 sm:pl-4">
              <span className="text-[10px] text-slate-400">Vehicle Type</span>
              <select
                value={vehicleType}
                onChange={(e) => setVehicleType(e.target.value)}
                className="bg-transparent text-xs font-semibold text-[#052430] focus:outline-none cursor-pointer"
              >
                <option value="Car">Car</option>
                <option value="Bike">Bike</option>
                <option value="EV">EV</option>
              </select>
            </label>

            <label className="flex flex-col cursor-pointer border-l border-slate-200 pl-3 sm:pl-4">
              <span className="text-[10px] text-slate-400">Rate</span>
              <select
                value={rateFilter}
                onChange={(e) => setRateFilter(e.target.value)}
                className="bg-transparent text-xs font-semibold text-[#052430] focus:outline-none cursor-pointer"
              >
                <option value="Rs. 150/hr">Rs. 150/hr</option>
                <option value="Rs. 120/hr">Rs. 120/hr</option>
                <option value="Rs. 100/hr">Rs. 100/hr</option>
              </select>
            </label>
          </div>

          <button
            type="submit"
            className="inline-flex items-center justify-center rounded-full bg-[#052430] hover:bg-[#0c3342] px-5 py-2 text-xs font-semibold text-white transition cursor-pointer shrink-0"
          >
            <span>Search</span>
          </button>
        </form>
      </div>

      {/* Pagination Dots */}
      <div className="flex items-center justify-center gap-2 mt-6">
        {[0, 1].map((dot) => (
          <button
            key={dot}
            type="button"
            aria-label={`Slide ${dot + 1}`}
            onClick={() => setActiveSlide(dot)}
            className={`h-1.5 w-1.5 rounded-full transition cursor-pointer ${
              activeSlide === dot ? "bg-[#052430]" : "bg-slate-300"
            }`}
          />
        ))}
      </div>

      {/* Most Viewed */}
      <section
        id="most-viewed"
        className="mx-auto w-full max-w-[1040px] px-4 sm:px-6 pt-10 pb-8"
      >
        <div className="text-center mb-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[#052430]">
            Most Viewed
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            Discover top-rated parking spots near major hubs. Book securely with
            instant confirmation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {HUBS.map((hub) => (
            <article key={hub.id} className="flex flex-col">
              <div className="overflow-hidden rounded-lg bg-[#f1f5f9] h-40 sm:h-44">
                <img
                  src={hub.image}
                  alt={hub.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <h3 className="mt-3 text-xs font-bold text-[#052430]">
                {hub.title}
              </h3>

              <ul className="mt-1.5 space-y-0.5 text-[11px] text-slate-500 list-disc pl-4">
                <li>Location: {hub.location}</li>
                <li>Rate: {hub.rate}</li>
                <li>Rating: {hub.rating}</li>
                <li className="leading-snug">Description: {hub.description}</li>
              </ul>
            </article>
          ))}
        </div>

        <div className="flex items-center justify-center gap-2 mt-8">
          {[0, 1].map((dot) => (
            <button
              key={dot}
              type="button"
              aria-label={`Hub page ${dot + 1}`}
              onClick={() => setActiveSlide(dot)}
              className={`h-1.5 w-1.5 rounded-full transition cursor-pointer ${
                activeSlide === dot ? "bg-[#052430]" : "bg-slate-300"
              }`}
            />
          ))}
        </div>
      </section>

      {/* Why Choose ParkEase */}
      <section
        id="why-choose"
        className="mx-auto w-full max-w-[1040px] px-4 sm:px-6 pt-8 pb-16"
      >
        <div className="text-center mb-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[#052430]">
            Why Choose ParkEase
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            Seamless, reliable, and smart parking management at your fingertips
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="rounded-lg bg-[#f1f5f9] p-6">
            <h3 className="text-xs font-bold text-[#052430]">
              Instant Slot Reservation
            </h3>
            <p className="mt-2 text-[11px] leading-relaxed text-slate-500">
              Book your parking spot ahead of time in seconds and skip the queue
              completely.
            </p>
          </div>

          <div className="rounded-lg bg-[#f1f5f9] p-6">
            <h3 className="text-xs font-bold text-[#052430]">
              Real-Time Navigation
            </h3>
            <p className="mt-2 text-[11px] leading-relaxed text-slate-500">
              Get turn-by-turn directions directly to your reserved parking bay
              in real time.
            </p>
          </div>

          <div className="rounded-lg bg-[#f1f5f9] p-6">
            <h3 className="text-xs font-bold text-[#052430]">
              Contactless Payment
            </h3>
            <p className="mt-2 text-[11px] leading-relaxed text-slate-500">
              Pay seamlessly with instant digital receipts and flexible hourly
              rates.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto bg-[#052430] text-white py-10 px-4 text-center">
        <h2 className="text-base sm:text-lg font-bold">
          Ready to Park Without Hassle?
        </h2>
        <p className="mt-1 text-[11px] text-[#9cb3bd]">
          Experience effortless slot reservations
        </p>

        <div className="mt-4">
          <Link
            href="/register"
            className="inline-flex items-center gap-1 rounded bg-[#2394d1] hover:bg-[#1e88c2] px-4 py-1.5 text-[11px] font-semibold text-white transition"
          >
            <span>Reserve Slot Now</span>
            <span aria-hidden="true">-&gt;</span>
          </Link>
        </div>

        <div className="mt-6 text-[10px] text-[#8ba3ae]">
          Privacy • Terms • Contact
        </div>
        <div className="mt-2 text-[10px] text-[#8ba3ae]">
          ParkEase © 2026
        </div>
      </footer>
    </div>
  );
}
