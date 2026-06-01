export default function FAQ() {
  const faqs = [
    {
      question: "Do I need to create an account?",
      answer: "No. You can run an audit before creating an account.",
    },
    {
      question: "How accurate are the recommendations?",
      answer:
        "Recommendations are based on current pricing data and optimization rules.",
    },
    {
      question: "Will my pricing data be stored?",
      answer: "Only if you choose to save your report.",
    },
    {
      question: "Can I share my audit report?",
      answer: "Yes. Every audit can have a shareable public URL.",
    },
    {
      question: "Do you support API pricing?",
      answer: "Yes. OpenAI, Anthropic, Gemini and other AI APIs are supported.",
    },
  ];

  return (
    <section id="faq" className="py-24">
      <div className="mx-auto max-w-4xl px-6">
        <h2 className="mb-12 text-center text-4xl font-bold">
          Frequently Asked Questions
        </h2>

        <div className="space-y-6">
          {faqs.map((faq) => (
            <div key={faq.question} className="rounded-xl border p-6">
              <h3 className="mb-2 text-xl font-semibold">{faq.question}</h3>

              <p className="text-gray-600">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
