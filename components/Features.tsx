import { features } from "@/data/features";

export default function Features() {
  return (
    <section
      id="features"
      className="bg-[#172B36] py-28"
    >
      <div className="mx-auto max-w-7xl px-6">

        <div className="text-center">

          <p className="text-[#FFC801] uppercase tracking-[0.3em] text-sm">
            Features
          </p>

          <h2 className="mt-4 text-5xl font-bold">
            Powerful Features
          </h2>

          <p className="mt-6 text-gray-400 max-w-2xl mx-auto">
            Everything you need to automate workflows,
            collaborate with your team and scale your business.
          </p>

        </div>

        <div className="mt-20 grid gap-6 md:grid-cols-3 auto-rows-[220px]">

          {features.map((feature) => (

            <div
              key={feature.id}
              className={`rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-lg transition-all duration-300 hover:-translate-y-2 hover:border-[#FFC801]
              ${
                feature.size === "large"
                  ? "md:col-span-2"
                  : feature.size === "wide"
                  ? "md:col-span-3"
                  : ""
              }`}
            >

              <div className="mb-6 h-14 w-14 rounded-2xl bg-[#FFC801]/20 flex items-center justify-center text-2xl">
                ✦
              </div>

              <h3 className="text-2xl font-bold">
                {feature.title}
              </h3>

              <p className="mt-4 text-gray-400 leading-7">
                {feature.description}
              </p>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}