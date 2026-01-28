import { Code, Brain, TrendingUp } from 'lucide-react';

const specializations = [
  {
    title: 'Scalable Full-Stack Systems',
    icon: Code,
    color: '#3B82F6',
    glowColor: 'rgba(59, 130, 246, 0.5)',
    delay: '0s',
    offset: 0
  },
  {
    title: 'Predictive Models & NLP',
    icon: Brain,
    color: '#7C3AED',
    glowColor: 'rgba(124, 58, 237, 0.5)',
    delay: '0.2s',
    offset: 60
  },
  {
    title: 'Visualizing Hidden Patterns',
    icon: TrendingUp,
    color: '#06B6D4',
    glowColor: 'rgba(6, 182, 212, 0.5)',
    delay: '0.4s',
    offset: 120
  }
];

export function SpecializationCards() {
  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0F1115] to-[#050505]"></div>

      <div className="relative max-w-[1440px] mx-auto px-8">
        <h2 
          className="text-5xl text-center mb-20"
          style={{ color: 'var(--neuro-white)' }}
        >
          Specialization Domains
        </h2>

        <div className="grid grid-cols-3 gap-8">
          {specializations.map((spec, idx) => {
            const Icon = spec.icon;
            return (
              <div
                key={idx}
                className="glass rounded-2xl p-8 relative transition-all hover:scale-105 hover:-translate-y-4"
                style={{
                  borderColor: spec.color,
                  borderWidth: '2px',
                  boxShadow: `0 20px 60px ${spec.glowColor}`,
                  transform: `translateY(${spec.offset}px)`,
                  animationDelay: spec.delay
                }}
              >
                {/* Floating effect shadow */}
                <div 
                  className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-3/4 h-8 rounded-full blur-xl opacity-50"
                  style={{ background: spec.color }}
                ></div>

                {/* Icon with hexagonal backdrop */}
                <div className="relative w-20 h-20 mb-6 mx-auto">
                  <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full">
                    <polygon 
                      points="50 5, 90 28, 90 72, 50 95, 10 72, 10 28" 
                      fill="rgba(0, 0, 0, 0.3)"
                      stroke={spec.color}
                      strokeWidth="2"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Icon size={32} style={{ color: spec.color }} />
                  </div>
                </div>

                <h3 
                  className="text-2xl text-center"
                  style={{ color: 'var(--neuro-white)' }}
                >
                  {spec.title}
                </h3>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
