export default function Hero() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2">
        {/* Left Side */}
        <div>
          <span className="rounded-full bg-gray-100 px-4 py-2 text-sm font-medium">
            Save Money On AI Tools
          </span>

          <h1 className="mt-6 text-5xl font-bold leading-tight text-black">
            {" "}
            Stop Overpaying
            <br />
            For AI Tools
          </h1>

          <p className="mt-6 text-lg text-gray-600">
            Analyze your AI stack, identify waste, compare alternatives, and
            discover savings opportunities in seconds.
          </p>

          <div className="mt-8 flex gap-4">
            <button className="rounded-xl bg-black px-6 py-3 font-medium text-white hover:bg-gray-800">
              Get Free Audit
            </button>

            <button className="rounded-xl border px-6 py-3 font-medium hover:bg-gray-50">
              View Demo
            </button>
          </div>
        </div>

        {/* Right Side */}
        <div className="rounded-2xl border bg-white p-6 shadow-xl">
          <div className="mb-6 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-black">Audit Summary</h3>

            <span className="rounded-full bg-green-100 px-3 py-1 text-sm text-green-700">
              Optimized
            </span>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between">
              <span>Current Spend</span>
              <span className="font-semibold">$1200/mo</span>
            </div>

            <div className="flex justify-between">
              <span>Optimized Spend</span>
              <span className="font-semibold">$780/mo</span>
            </div>

            <div className="flex justify-between text-green-600">
              <span>Potential Savings</span>
              <span className="font-bold">$420/mo</span>
            </div>
          </div>

          <hr className="my-6" />

          <div>
            <h4 className="mb-3 font-semibold text-black">Recommendations</h4>

            <ul className="space-y-2 text-sm text-gray-600">
              <li>✓ Downgrade ChatGPT Team</li>
              <li>✓ Remove unused Cursor seats</li>
              <li>✓ Optimize API usage tier</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
