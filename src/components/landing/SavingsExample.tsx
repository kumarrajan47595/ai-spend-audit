export default function SavingsExample() {
  return (
    <section className="bg-black py-24 text-white">
      <div className="mx-auto max-w-5xl px-6 text-center">
        <h2 className="text-4xl font-bold">Example Cost Optimization</h2>

        <p className="mt-4 text-gray-300">
          See how a typical startup could reduce AI spending.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl bg-white/10 p-8">
            <h3 className="text-lg">Current Cost</h3>
            <p className="mt-4 text-4xl font-bold">$1,200</p>
          </div>

          <div className="rounded-2xl bg-white/10 p-8">
            <h3 className="text-lg">Optimized Cost</h3>
            <p className="mt-4 text-4xl font-bold">$780</p>
          </div>

          <div className="rounded-2xl bg-green-500 p-8">
            <h3 className="text-lg">Monthly Savings</h3>
            <p className="mt-4 text-4xl font-bold">$420</p>
          </div>
        </div>
      </div>
    </section>
  );
}
