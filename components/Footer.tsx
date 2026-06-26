export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#172B36] py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 md:flex-row">

        <div>
          <h2 className="text-3xl font-bold">
            Fluxora
          </h2>

          <p className="mt-2 text-gray-400">
            Build Faster. Work Smarter. Scale Better.
          </p>
        </div>

        <div className="flex gap-8 text-gray-400">

          <a href="#features" className="hover:text-white">
            Features
          </a>

          <a href="#pricing" className="hover:text-white">
            Pricing
          </a>

          <a href="#reviews" className="hover:text-white">
            Reviews
          </a>

        </div>

      </div>
    </footer>
  );
}