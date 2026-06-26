const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Product Manager",
    company: "TechNova",
    review:
      "Fluxora transformed our workflow. Our team is now much faster and more organized.",
  },
  {
    name: "David Chen",
    role: "Founder",
    company: "GrowthLabs",
    review:
      "The automation features saved us countless hours every week. Highly recommended.",
  },
  {
    name: "Emily Carter",
    role: "Operations Lead",
    company: "VisionX",
    review:
      "Beautiful interface, excellent performance, and incredibly easy to use.",
  },
];

export default function Testimonials() {
  return (
    <section
      id="reviews"
      className="bg-[#172B36] py-28"
    >
      <div className="mx-auto max-w-7xl px-6">

        <div className="text-center">
          <p className="text-[#FFC801] uppercase tracking-[0.3em] text-sm">
            Testimonials
          </p>

          <h2 className="mt-4 text-5xl font-bold">
            Loved by Teams
          </h2>

          <p className="mt-6 text-gray-400 max-w-2xl mx-auto">
            Thousands of professionals trust Fluxora every day.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">

          {testimonials.map((item) => (
            <div
              key={item.name}
              className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-lg"
            >
              <p className="text-gray-300 leading-7">
                "{item.review}"
              </p>

              <div className="mt-8">
                <h3 className="font-bold text-xl">
                  {item.name}
                </h3>

                <p className="text-gray-400">
                  {item.role} • {item.company}
                </p>
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}