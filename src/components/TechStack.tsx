const technologies = [
  { name: 'Python', icon: '🐍' },
  { name: 'TensorFlow', icon: '🧠' },
  { name: 'React', icon: '⚛️' },
  { name: 'Docker', icon: '🐳' },
  { name: 'AWS', icon: '☁️' },
  { name: 'PostgreSQL', icon: '🐘' },
  { name: 'Node.js', icon: '🟢' },
  { name: 'TypeScript', icon: '💙' },
  { name: 'Kubernetes', icon: '☸️' },
  { name: 'PyTorch', icon: '🔥' },
  { name: 'GraphQL', icon: '◼️' },
  { name: 'MongoDB', icon: '🍃' },
];

export function TechStack() {
  return (
    <section id="stack" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0F1115] to-[#050505]"></div>

      <div className="relative max-w-[1440px] mx-auto px-8">
        <h2 
          className="text-5xl text-center mb-16"
          style={{ color: 'var(--neuro-white)' }}
        >
          Tech Stack
        </h2>

        {/* Scrolling strip with fade edges */}
        <div className="relative">
          {/* Left fade */}
          <div 
            className="absolute left-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
            style={{ background: 'linear-gradient(90deg, #050505 0%, transparent 100%)' }}
          ></div>
          
          {/* Right fade */}
          <div 
            className="absolute right-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
            style={{ background: 'linear-gradient(270deg, #050505 0%, transparent 100%)' }}
          ></div>

          {/* Scrolling content */}
          <div className="flex overflow-hidden">
            <div className="flex gap-8 animate-scroll">
              {[...technologies, ...technologies].map((tech, idx) => (
                <div
                  key={idx}
                  className="glass rounded-xl px-8 py-6 flex items-center gap-4 whitespace-nowrap min-w-fit"
                  style={{
                    filter: idx > technologies.length - 3 ? 'blur(2px)' : 'none'
                  }}
                >
                  <span className="text-3xl">{tech.icon}</span>
                  <span className="text-xl" style={{ color: 'var(--neuro-white)' }}>
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Client logos section */}
        <div className="mt-20">
          <p className="text-center mb-8" style={{ color: 'var(--neuro-silver)' }}>
            Trusted by leading organizations
          </p>
          <div className="flex justify-center gap-12 opacity-40">
            {['ACME Corp', 'Tech Innovators', 'DataStream Inc', 'Neural Labs'].map((client) => (
              <div 
                key={client}
                className="text-xl tracking-wider"
                style={{ color: 'var(--neuro-white)' }}
              >
                {client}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
