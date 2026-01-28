export function CaseStudy() {
  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] to-[#0F1115]"></div>

      {/* Purple glow on left */}
      <div 
        className="absolute left-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full opacity-20 blur-[120px]"
        style={{ background: 'radial-gradient(circle, #7C3AED 0%, transparent 70%)' }}
      ></div>

      <div className="relative max-w-[1440px] mx-auto px-8">
        <div className="grid grid-cols-2 gap-16 items-center">
          {/* Left - 3D Tablet Visualization */}
          <div className="relative">
            {/* Main tablet */}
            <div 
              className="relative glass rounded-2xl p-4 transform -rotate-6 hover:rotate-0 transition-transform duration-500"
              style={{
                boxShadow: '0 40px 80px rgba(124, 58, 237, 0.4)',
                perspective: '1000px'
              }}
            >
              <img 
                src="https://images.unsplash.com/photo-1527697911963-20cb424e9608?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmFseXRpY3MlMjBkYXNoYm9hcmQlMjB0YWJsZXQlMjBkZXZpY2V8ZW58MXx8fHwxNzY5NjM2MzIzfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Dashboard"
                className="w-full h-auto rounded-xl"
              />
            </div>

            {/* Orbiting geometric shapes */}
            <div className="absolute -top-8 -right-8 animate-float">
              <svg width="60" height="60" viewBox="0 0 60 60">
                <polygon 
                  points="30 5, 55 17, 55 43, 30 55, 5 43, 5 17" 
                  fill="none" 
                  stroke="#06B6D4" 
                  strokeWidth="2"
                />
              </svg>
            </div>

            <div className="absolute -bottom-8 -left-8 animate-float" style={{ animationDelay: '1s' }}>
              <svg width="50" height="50" viewBox="0 0 50 50">
                <circle 
                  cx="25" 
                  cy="25" 
                  r="20" 
                  fill="none" 
                  stroke="#3B82F6" 
                  strokeWidth="2"
                />
              </svg>
            </div>

            <div className="absolute top-1/2 -right-12 animate-float" style={{ animationDelay: '0.5s' }}>
              <svg width="40" height="40" viewBox="0 0 40 40">
                <polygon 
                  points="20 5, 35 15, 35 25, 20 35, 5 25, 5 15" 
                  fill="none" 
                  stroke="#7C3AED" 
                  strokeWidth="2"
                />
              </svg>
            </div>
          </div>

          {/* Right - Text Content */}
          <div className="space-y-6">
            <div className="inline-block px-4 py-2 rounded-full glass">
              <span style={{ color: '#7C3AED' }}>Featured Case Study</span>
            </div>

            <h2 className="text-5xl" style={{ color: 'var(--neuro-white)' }}>
              AI-Powered Market Analysis
            </h2>

            <p className="text-xl leading-relaxed" style={{ color: 'var(--neuro-silver)' }}>
              A comprehensive platform that leverages deep learning algorithms to analyze market trends, 
              predict price movements, and provide actionable insights. Built with real-time data processing 
              and interactive visualizations.
            </p>

            <div className="space-y-4 pt-4">
              <div className="flex items-start gap-4">
                <div 
                  className="w-2 h-2 rounded-full mt-2"
                  style={{ background: '#7C3AED' }}
                ></div>
                <div>
                  <h4 style={{ color: 'var(--neuro-white)' }}>95% Prediction Accuracy</h4>
                  <p style={{ color: 'var(--neuro-silver)' }}>
                    Using ensemble methods and LSTM networks
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div 
                  className="w-2 h-2 rounded-full mt-2"
                  style={{ background: '#06B6D4' }}
                ></div>
                <div>
                  <h4 style={{ color: 'var(--neuro-white)' }}>Real-time Processing</h4>
                  <p style={{ color: 'var(--neuro-silver)' }}>
                    Handles 1M+ data points per second
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div 
                  className="w-2 h-2 rounded-full mt-2"
                  style={{ background: '#3B82F6' }}
                ></div>
                <div>
                  <h4 style={{ color: 'var(--neuro-white)' }}>Interactive Dashboards</h4>
                  <p style={{ color: 'var(--neuro-silver)' }}>
                    Custom visualizations with D3.js and WebGL
                  </p>
                </div>
              </div>
            </div>

            <button 
              className="mt-8 px-8 py-4 rounded-full transition-all hover:scale-105"
              style={{ 
                background: 'linear-gradient(135deg, #7C3AED 0%, #A855F7 100%)',
                color: 'var(--neuro-white)',
                boxShadow: '0 0 30px rgba(124, 58, 237, 0.5)'
              }}
            >
              Read Full Case Study
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
