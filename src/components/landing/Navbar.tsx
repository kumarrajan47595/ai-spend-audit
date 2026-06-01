export default function Navbar() {
  return (
    <nav className="border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <div>
          <h1 className="text-2xl font-bold">AI Spend Audit</h1>
        </div>

        {/* Navigation */}
        <div className="hidden gap-8 md:flex">
          <a href="#features" className="text-gray-600 hover:text-black">
            Features
          </a>
          <a href="#how-it-works" className="text-gray-600 hover:text-black">
            How It Works
          </a>
          <a href="#faq" className="text-gray-600 hover:text-black">
            FAQ
          </a>
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <button className="rounded-lg px-4 py-2 text-sm font-medium">
            Sign In
          </button>

          <button className="rounded-lg bg-black px-4 py-2 text-sm font-medium text-white hover:bg-gray-800">
            Get Free Audit
          </button>
        </div>
      </div>
    </nav>
  );
}
