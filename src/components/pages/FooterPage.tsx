export default function FooterPage({ onNext }: { onNext?: () => void } = {}) {
  return (
    <footer className="relative py-10 px-6 border-t-2 border-[var(--valentine-blush)] bg-[var(--valentine-cream)]/50">
      <div className="max-w-2xl mx-auto text-center">
        <p className="font-display text-2xl text-[var(--valentine-deep)] font-semibold mb-2">
          Forever Yours
        </p>
        <p className="text-[var(--valentine-muted)] text-sm">
          Made with love for Barsha ♥
        </p>
      </div>
    </footer>
  );
}
