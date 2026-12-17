export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-5 py-8 text-sm text-ink-soft sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          <span className="font-bold text-ink">
            Belajar<span className="text-brand">Pas</span>
          </span>{" "}
          Prototipe kuis gaya belajar.
        </p>
        <p>© 2026 BelajarPas. Dibuat untuk keperluan prototipe.</p>
      </div>
    </footer>
  );
}
