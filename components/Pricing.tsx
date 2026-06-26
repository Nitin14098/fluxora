"use client";

import { useMemo, useState } from "react";
import { pricingMatrix, currencies } from "@/data/pricing";

export default function Pricing() {
  const [billing, setBilling] = useState<"monthly" | "annual">("monthly");
  const [currency, setCurrency] =
    useState<keyof typeof currencies>("USD");

  const plans = useMemo(() => {
    return Object.entries(pricingMatrix).map(([name, plan]) => {
      const price =
        billing === "annual"
          ? plan.base * 12 * 0.8
          : plan.base;

      return {
        name,
        features: plan.features,
        price: Math.round(price * currencies[currency].multiplier),
      };
    });
  }, [billing, currency]);

  return (
    <section id="pricing" className="bg-[#172B36] py-28">
      <div className="mx-auto max-w-7xl px-6">

        <div className="text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-[#FFC801]">
            Pricing
          </p>

          <h2 className="mt-4 text-5xl font-bold">
            Simple Pricing
          </h2>
        </div>

        {/* Controls */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">

          <button
            onClick={() => setBilling("monthly")}
            className={`rounded-xl px-6 py-3 ${
              billing === "monthly"
                ? "bg-[#FFC801] text-black"
                : "bg-white/10"
            }`}
          >
            Monthly
          </button>

          <button
            onClick={() => setBilling("annual")}
            className={`rounded-xl px-6 py-3 ${
              billing === "annual"
                ? "bg-[#FFC801] text-black"
                : "bg-white/10"
            }`}
          >
            Annual (20% Off)
          </button>

          <select
            value={currency}
            onChange={(e) =>
              setCurrency(e.target.value as keyof typeof currencies)
            }
            className="rounded-xl bg-white/10 px-4 py-3"
          >
            <option value="USD">USD</option>
            <option value="INR">INR</option>
            <option value="EUR">EUR</option>
          </select>

        </div>

        {/* Pricing Cards */}
        <div className="mt-16 grid gap-8 md:grid-cols-3">

          {plans.map((plan) => (
            <div
              key={plan.name}
              className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-lg"
            >
              <h3 className="text-3xl font-bold">
                {plan.name}
              </h3>

              <p className="mt-6 text-5xl font-bold">
                {currencies[currency].symbol}
                {plan.price}
              </p>

              <ul className="mt-8 space-y-3 text-gray-300">
                {plan.features.map((feature) => (
                  <li key={feature}>✓ {feature}</li>
                ))}
              </ul>

              <button className="mt-10 w-full rounded-xl bg-[#FFC801] py-3 font-semibold text-black">
                Choose Plan
              </button>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}