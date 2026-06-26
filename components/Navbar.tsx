export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 border-b border-white/10 bg-[#172B36]/80 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <h1 className="text-3xl font-bold text-white">Fluxora</h1>

        {/* Navigation */}
        <nav className="hidden items-center gap-10 md:flex">
          <a href="#features" className="text-gray-300 transition hover:text-[#FFC801]">
            Features
          </a>

          <a href="#pricing" className="text-gray-300 transition hover:text-[#FFC801]">
            Pricing
          </a>

          <a href="#reviews" className="text-gray-300 transition hover:text-[#FFC801]">
            Reviews
          </a>
        </nav>

        {/* Button */}
        <button className="rounded-xl bg-[#FFC801] px-6 py-3 font-semibold text-black transition hover:scale-105">
          Get Started
        </button>
      </div>
    </header>
  );
}