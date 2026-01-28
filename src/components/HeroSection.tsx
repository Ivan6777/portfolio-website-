export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#0F1115] to-[#050505]"></div>
      
      {/* Radial glow behind neural network */}
      <div 
        className="absolute top-1/2 right-1/4 w-[600px] h-[600px] rounded-full opacity-30 blur-[120px]"
        style={{ background: 'radial-gradient(circle, #7C3AED 0%, transparent 70%)' }}
      ></div>

      <div className="relative max-w-[1440px] mx-auto px-8 py-20 grid grid-cols-2 gap-16 items-center">
        {/* Text Content - Left */}
        <div className="space-y-8">
          <h1 
            className="text-6xl leading-tight tracking-tight"
            style={{ color: 'var(--neuro-white)' }}
          >
            Architecting Intelligence from Chaos.
          </h1>
          
          <p className="text-xl" style={{ color: 'var(--neuro-silver)' }}>
            Full-Stack Engineering | Machine Learning | Data Art.
          </p>

          <button 
            className="px-8 py-4 rounded-full transition-all hover:scale-105 hover:shadow-2xl"
            style={{ 
              background: 'linear-gradient(135deg, #7C3AED 0%, #A855F7 100%)',
              color: 'var(--neuro-white)',
              boxShadow: '0 0 30px rgba(124, 58, 237, 0.5)'
            }}
          >
            Explore the System
          </button>
        </div>

        {/* Neural Network Visualization - Right */}
        <div className="relative h-[600px] flex items-center justify-center">
          <NeuralNetwork />
        </div>
      </div>
    </section>
  );
}

function NeuralNetwork() {
  // Generate neural network nodes and connections
  const nodes = [
    // Layer 1
    { x: 100, y: 100, delay: 0 },
    { x: 100, y: 200, delay: 0.2 },
    { x: 100, y: 300, delay: 0.4 },
    { x: 100, y: 400, delay: 0.6 },
    { x: 100, y: 500, delay: 0.8 },
    
    // Layer 2
    { x: 250, y: 80, delay: 1 },
    { x: 250, y: 180, delay: 1.2 },
    { x: 250, y: 280, delay: 1.4 },
    { x: 250, y: 380, delay: 1.6 },
    { x: 250, y: 480, delay: 1.8 },
    
    // Layer 3
    { x: 400, y: 150, delay: 2 },
    { x: 400, y: 250, delay: 2.2 },
    { x: 400, y: 350, delay: 2.4 },
    { x: 400, y: 450, delay: 2.6 },
    
    // Layer 4 (output)
    { x: 550, y: 200, delay: 3 },
    { x: 550, y: 300, delay: 3.2 },
    { x: 550, y: 400, delay: 3.4 },
  ];

  const connections = [
    // Layer 1 to Layer 2
    [0, 5], [0, 6], [1, 6], [1, 7], [2, 7], [2, 8], [3, 8], [3, 9], [4, 9],
    // Layer 2 to Layer 3
    [5, 10], [6, 10], [6, 11], [7, 11], [7, 12], [8, 12], [8, 13], [9, 13],
    // Layer 3 to Layer 4
    [10, 14], [11, 14], [11, 15], [12, 15], [12, 16], [13, 16],
  ];

  return (
    <svg viewBox="0 0 650 600" className="w-full h-full">
      <defs>
        <filter id="node-glow">
          <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>

      {/* Connections */}
      {connections.map(([from, to], idx) => (
        <line
          key={idx}
          x1={nodes[from].x}
          y1={nodes[from].y}
          x2={nodes[to].x}
          y2={nodes[to].y}
          stroke="#7C3AED"
          strokeWidth="1"
          opacity="0.3"
        />
      ))}

      {/* Nodes */}
      {nodes.map((node, idx) => (
        <g key={idx}>
          <circle
            cx={node.x}
            cy={node.y}
            r="6"
            fill="#7C3AED"
            filter="url(#node-glow)"
            className="animate-pulse-glow"
            style={{ animationDelay: `${node.delay}s` }}
          />
        </g>
      ))}

      {/* Hexagon cloud in center */}
      <g transform="translate(325, 300)">
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const angle = (i * 60 * Math.PI) / 180;
          const x = Math.cos(angle) * 80;
          const y = Math.sin(angle) * 80;
          return (
            <polygon
              key={i}
              points="0,-20 17,-10 17,10 0,20 -17,10 -17,-10"
              transform={`translate(${x}, ${y})`}
              fill="none"
              stroke="#7C3AED"
              strokeWidth="2"
              opacity="0.6"
              className="animate-float"
              style={{ animationDelay: `${i * 0.5}s` }}
            />
          );
        })}
        {/* Center hexagon */}
        <polygon
          points="0,-30 26,-15 26,15 0,30 -26,15 -26,-15"
          fill="none"
          stroke="#7C3AED"
          strokeWidth="3"
          filter="url(#node-glow)"
        />
        <circle cx="0" cy="0" r="12" fill="#7C3AED" className="animate-pulse-glow" />
      </g>
    </svg>
  );
}
