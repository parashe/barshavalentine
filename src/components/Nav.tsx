export default function Nav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[var(--valentine-cream)]/95 backdrop-blur-md border-b-2 border-[var(--valentine-blush)] shadow-md">
      <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
        <span className="font-display text-2xl font-semibold text-[var(--valentine-deep)] flex items-center gap-2">
          <span className="text-[var(--valentine-rose)] animate-float">♥</span> For Barsha
        </span>
        <div className="flex gap-6 md:gap-8 text-sm font-medium text-[var(--valentine-muted)]">
          <a href="#promises" className="hover:text-[var(--valentine-rose)] transition-colors">Home</a>
          <a href="#hero" className="hover:text-[var(--valentine-rose)] transition-colors">Barsha</a>
          <a href="#gallery" className="hover:text-[var(--valentine-rose)] transition-colors">Our Moments</a>
          <a href="#valentine" className="hover:text-[var(--valentine-rose)] transition-colors">Valentine</a>
        </div>
      </div>
    </nav>
  );
}
