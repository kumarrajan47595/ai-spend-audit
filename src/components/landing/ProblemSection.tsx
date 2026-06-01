export default function ProblemSection() {
  const problems = [
    {
      title: "Unused Seats",
      description: "Teams often pay for licenses that nobody actively uses.",
    },
    {
      title: "Wrong Plans",
      description: "Enterprise plans are frequently purchased too early.",
    },
    {
      title: "Duplicate Tools",
      description: "Multiple AI products overlap in functionality.",
    },
    {
      title: "Retail Pricing",
      description: "Many companies pay retail instead of optimized pricing.",
    },
  ];

  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="mb-4 text-center text-4xl font-bold">
          Most Teams Don't Know They're Overspending
        </h2>

        <p className="mx-auto mb-12 max-w-2xl text-center text-gray-600">
          AI expenses grow quickly when plans, seats, and tools aren't reviewed
          regularly.
        </p>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {problems.map((problem) => (
            <div
              key={problem.title}
              className="rounded-2xl border p-6 shadow-sm transition hover:shadow-lg"
            >
              <h3 className="mb-3 text-xl font-semibold">{problem.title}</h3>

              <p className="text-gray-600">{problem.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
