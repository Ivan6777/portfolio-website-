import { Award, Trophy, Rocket } from 'lucide-react';

const milestones = [
  {
    year: '2026',
    title: 'Deployed Enterprise SaaS',
    description: 'Launched scalable ML platform serving 10K+ users',
    icon: Rocket,
    color: '#06B6D4'
  },
  {
    year: '2025',
    title: 'Hackathon Winner',
    description: 'First place at Global AI Innovation Challenge',
    icon: Trophy,
    color: '#7C3AED'
  },
  {
    year: '2024',
    title: 'Certified TensorFlow Developer',
    description: 'Advanced certification in ML and Deep Learning',
    icon: Award,
    color: '#3B82F6'
  }
];

export function Timeline() {
  return (
    <section id="labs" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0F1115] to-[#050505]"></div>

      <div className="relative max-w-[1440px] mx-auto px-8">
        <h2 
          className="text-5xl text-center mb-20"
          style={{ color: 'var(--neuro-white)' }}
        >
          Milestones & Achievements
        </h2>

        <div className="relative max-w-3xl mx-auto">
          {/* Vertical line */}
          <div 
            className="absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2"
            style={{ background: 'linear-gradient(180deg, #7C3AED 0%, #06B6D4 100%)' }}
          ></div>

          {/* Timeline items */}
          <div className="space-y-24">
            {milestones.map((milestone, idx) => {
              const Icon = milestone.icon;
              const isEven = idx % 2 === 0;

              return (
                <div 
                  key={idx}
                  className={`relative flex items-center ${isEven ? 'justify-start' : 'justify-end'}`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-1/2 -translate-x-1/2 z-10">
                    <div 
                      className="w-6 h-6 rounded-full animate-pulse-glow"
                      style={{ 
                        background: milestone.color,
                        boxShadow: `0 0 20px ${milestone.color}`
                      }}
                    ></div>
                  </div>

                  {/* Content card */}
                  <div 
                    className={`w-[45%] glass rounded-2xl p-8 hover:scale-105 transition-all ${
                      isEven ? 'mr-auto' : 'ml-auto'
                    }`}
                    style={{
                      borderColor: milestone.color,
                      borderWidth: '2px',
                      boxShadow: `0 20px 60px ${milestone.color}40`
                    }}
                  >
                    {/* Icon with hexagonal backdrop */}
                    <div className="flex items-start gap-6">
                      <div className="relative w-16 h-16 flex-shrink-0">
                        <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full">
                          <polygon 
                            points="50 5, 90 28, 90 72, 50 95, 10 72, 10 28" 
                            fill="rgba(0, 0, 0, 0.3)"
                            stroke={milestone.color}
                            strokeWidth="2"
                          />
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <Icon size={28} style={{ color: milestone.color }} />
                        </div>
                      </div>

                      <div className="flex-1">
                        <div 
                          className="text-sm mb-2"
                          style={{ color: milestone.color }}
                        >
                          {milestone.year}
                        </div>
                        <h3 className="text-2xl mb-2" style={{ color: 'var(--neuro-white)' }}>
                          {milestone.title}
                        </h3>
                        <p style={{ color: 'var(--neuro-silver)' }}>
                          {milestone.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
