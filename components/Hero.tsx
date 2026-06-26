export default function Hero() {
  return (
    <section className="min-h-screen bg-[#172B36] pt-32 text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">
        {/* Left */}
        <div>
          <span className="rounded-full border border-[#FFC801]/30 bg-[#FFC801]/10 px-4 py-2 text-sm text-[#FFC801]">
            Intelligent Workflow Platform
          </span>

          <h1 className="mt-8 text-5xl font-bold leading-tight lg:text-7xl">
            Build Faster.
            <br />
            Work Smarter.
            <br />
            Scale Better.
          </h1>

          <p className="mt-8 max-w-xl text-lg text-gray-300">
            Simplify projects, automate repetitive tasks, collaborate with your
            team, and manage everything from one powerful platform.
          </p>

          <div className="mt-10 flex gap-4">
            <button className="rounded-xl bg-[#FFC801] px-7 py-3 font-semibold text-black transition hover:scale-105">
              Get Started
            </button>

            <button className="rounded-xl border border-white/20 px-7 py-3 transition hover:bg-white hover:text-black">
              Watch Demo
            </button>
          </div>
        </div>

        {/* Right Dashboard */}
        <div className="flex justify-center">
          <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
            <div className="mb-8 flex items-center justify-between">
              <h2 className="text-2xl font-bold">Dashboard</h2>

              <span className="rounded-full bg-[#FFC801] px-3 py-1 text-sm text-black">
                Live
              </span>
            </div>

            <div className="space-y-6">
              {[
                { label: "Workflow", value: "84%", width: "84%", color: "#FFC801" },
                { label: "Projects", value: "12", width: "70%", color: "#FF9932" },
                { label: "Productivity", value: "92%", width: "92%", color: "#F1F6F4" },
              ].map((item) => (
                <div key={item.label}>
                  <div className="mb-2 flex justify-between">
                    <span>{item.label}</span>
                    <span>{item.value}</span>
                  </div>

                  <div className="h-2 rounded-full bg-white/10">
                    <div
                      className="h-2 rounded-full"
                      style={{
                        width: item.width,
                        backgroundColor: item.color,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}