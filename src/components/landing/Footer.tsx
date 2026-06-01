export default function Footer() {
  return (
    <footer className="border-t py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 md:flex-row">
        <div>
          <h3 className="text-xl font-bold">AI Spend Audit</h3>
          <p className="text-sm text-gray-500">
            Optimize AI costs with confidence.
          </p>
        </div>

        <div className="flex gap-6 text-sm text-gray-600">
          <a href="#">Features</a>
          <a href="#">FAQ</a>
          <a href="#">Privacy</a>
          <a href="#">Contact</a>
        </div>
      </div>
    </footer>
  );
}
