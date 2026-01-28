export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5">
      <div className="max-w-[1440px] mx-auto px-8 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="relative w-10 h-10">
            {/* Hexagon with glow */}
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <defs>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
                  <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>
              <polygon 
                points="50 5, 90 28, 90 72, 50 95, 10 72, 10 28" 
                fill="none" 
                stroke="#7C3AED" 
                strokeWidth="3"
                filter="url(#glow)"
              />
              <circle cx="50" cy="50" r="8" fill="#7C3AED" className="animate-pulse-glow"/>
            </svg>
          </div>
          <span className="text-xl tracking-tight" style={{ color: 'var(--neuro-white)' }}>
            &lt;Dev/Neural&gt;
          </span>
        </div>

        {/* Navigation */}
        <nav className="flex items-center gap-8">
          {['Projects', 'Stack', 'Labs', 'Contact'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="relative transition-colors hover:text-[#7C3AED]"
              style={{ color: 'var(--neuro-silver)' }}
            >
              {item}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#7C3AED] transition-all hover:w-full"></span>
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
