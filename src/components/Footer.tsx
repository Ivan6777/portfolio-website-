import { Github, Linkedin, Mail, Twitter } from 'lucide-react';

export function Footer() {
  return (
    <footer id="contact" className="relative py-24 overflow-hidden">
      {/* Background with aurora glow */}
      <div className="absolute inset-0 bg-black"></div>
      <div 
        className="absolute bottom-0 left-0 right-0 h-96 opacity-30 blur-[120px]"
        style={{ background: 'radial-gradient(ellipse at bottom, #7C3AED 0%, transparent 70%)' }}
      ></div>

      <div className="relative max-w-[1440px] mx-auto px-8">
        <div className="text-center space-y-12">
          <h2 className="text-6xl" style={{ color: 'var(--neuro-white)' }}>
            Ready to collaborate?
          </h2>

          <p className="text-2xl max-w-2xl mx-auto" style={{ color: 'var(--neuro-silver)' }}>
            Let's build something extraordinary together. Reach out to discuss your next project.
          </p>

          {/* Contact button */}
          <button 
            className="px-10 py-5 rounded-full transition-all hover:scale-105 text-xl"
            style={{ 
              background: 'linear-gradient(135deg, #7C3AED 0%, #A855F7 100%)',
              color: 'var(--neuro-white)',
              boxShadow: '0 0 40px rgba(124, 58, 237, 0.6)'
            }}
          >
            Get In Touch
          </button>

          {/* Social Links */}
          <div className="flex justify-center gap-8 pt-8">
            {[
              { icon: Github, label: 'GitHub' },
              { icon: Linkedin, label: 'LinkedIn' },
              { icon: Twitter, label: 'Twitter' },
              { icon: Mail, label: 'Email' }
            ].map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href="#"
                  className="w-14 h-14 glass rounded-full flex items-center justify-center hover:scale-110 transition-all"
                  style={{ borderColor: '#7C3AED' }}
                  aria-label={social.label}
                >
                  <Icon size={24} style={{ color: 'var(--neuro-white)' }} />
                </a>
              );
            })}
          </div>

          {/* Divider */}
          <div className="pt-12">
            <div 
              className="w-full h-px mb-8"
              style={{ background: 'linear-gradient(90deg, transparent 0%, #7C3AED 50%, transparent 100%)' }}
            ></div>

            {/* Logo and copyright */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative w-8 h-8">
                  <svg viewBox="0 0 100 100" className="w-full h-full">
                    <polygon 
                      points="50 5, 90 28, 90 72, 50 95, 10 72, 10 28" 
                      fill="none" 
                      stroke="#7C3AED" 
                      strokeWidth="3"
                    />
                    <circle cx="50" cy="50" r="6" fill="#7C3AED" />
                  </svg>
                </div>
                <span style={{ color: 'var(--neuro-white)' }}>
                  &lt;Dev/Neural&gt;
                </span>
              </div>

              <p style={{ color: 'var(--neuro-silver)' }}>
                © 2026 [Your Name]. Engineered with Logic & Creativity.
              </p>

              <div className="flex gap-6">
                <a href="#" style={{ color: 'var(--neuro-silver)' }} className="hover:text-[#7C3AED] transition-colors">
                  Privacy
                </a>
                <a href="#" style={{ color: 'var(--neuro-silver)' }} className="hover:text-[#7C3AED] transition-colors">
                  Terms
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
