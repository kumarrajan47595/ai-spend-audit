export default function HowItWorks() {
  const steps = [
    {
      step: "01",
      title: "Enter Your AI Stack",
      description:
        "Add the tools, plans, seats, and monthly spend your team currently uses.",
    },
    {
      step: "02",
      title: "Get Instant Audit",
      description:
        "Our engine analyzes pricing, usage patterns, and optimization opportunities.",
    },
    {
      step: "03",
      title: "Reduce Costs",
      description: "Implement recommendations and save money every month.",
    },
  ];

  return (
    <section id="how-it-works" className="bg-gray-50 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="mb-4 text-center text-4xl font-bold">How It Works</h2>

        <p className="mx-auto mb-16 max-w-2xl text-center text-gray-600">
          Three simple steps to optimize your AI spending.
        </p>

        <div className="grid gap-8 md:grid-cols-3">
          {steps.map((step) => (
            <div key={step.step} className="rounded-2xl bg-white p-8 shadow-sm">
              <span className="text-sm font-bold text-blue-600">
                {step.step}
              </span>

              <h3 className="mt-4 text-2xl font-semibold">{step.title}</h3>

              <p className="mt-4 text-gray-600">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
