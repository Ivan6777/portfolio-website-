import Masonry from 'react-responsive-masonry';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    title: 'Neural Market Analyzer',
    description: 'AI-powered stock market prediction using LSTM networks',
    image: 'https://images.unsplash.com/photo-1761223976379-04c361d3068a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWNoaW5lJTIwbGVhcm5pbmclMjBhaSUyMHZpc3VhbGl6YXRpb258ZW58MXx8fHwxNzY5NTI0NjgxfDA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['Python', 'TensorFlow', 'React'],
    color: '#7C3AED'
  },
  {
    title: 'DataFlow Dashboard',
    description: 'Real-time data visualization platform for enterprise analytics',
    image: 'https://images.unsplash.com/photo-1761850167081-473019536383?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwdmlzdWFsaXphdGlvbiUyMGRhc2hib2FyZCUyMHNjcmVlbnxlbnwxfHx8fDE3Njk2MzYyODl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['D3.js', 'Node.js', 'PostgreSQL'],
    color: '#06B6D4'
  },
  {
    title: 'CodeStream IDE',
    description: 'Collaborative code editor with AI-powered suggestions',
    image: 'https://images.unsplash.com/photo-1557324232-b8917d3c3dcb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2RlJTIwZWRpdG9yJTIwcHJvZ3JhbW1pbmclMjBzY3JlZW58ZW58MXx8fHwxNzY5NjM2MjkwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['TypeScript', 'WebRTC', 'Monaco'],
    color: '#3B82F6'
  },
  {
    title: 'Quantum Pattern Recognition',
    description: 'Pattern detection in large datasets using quantum algorithms',
    image: 'https://images.unsplash.com/photo-1737505599159-5ffc1dcbc08f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXVyYWwlMjBuZXR3b3JrJTIwYWJzdHJhY3QlMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc2OTYzNjI5MHww&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['Qiskit', 'Python', 'NumPy'],
    color: '#7C3AED'
  },
  {
    title: 'Insights Analytics Suite',
    description: 'Advanced statistical analysis and forecasting platform',
    image: 'https://images.unsplash.com/photo-1762279389083-abf71f22d338?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwc2NpZW5jZSUyMGdyYXBocyUyMGNoYXJ0c3xlbnwxfHx8fDE3Njk2MzYyOTB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['R', 'Shiny', 'Pandas'],
    color: '#06B6D4'
  },
  {
    title: 'NeuroBridge API',
    description: 'RESTful API for neural network model deployment',
    image: 'https://images.unsplash.com/photo-1744640326166-433469d102f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpZmljaWFsJTIwaW50ZWxsaWdlbmNlJTIwY2lyY3VpdCUyMGJvYXJkfGVufDF8fHx8MTc2OTYzNDgyNnww&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['FastAPI', 'Docker', 'AWS'],
    color: '#3B82F6'
  }
];

export function ProjectMasonry() {
  return (
    <section id="projects" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] to-[#0F1115]"></div>

      <div className="relative max-w-[1440px] mx-auto px-8">
        <h2 
          className="text-5xl text-center mb-20"
          style={{ color: 'var(--neuro-white)' }}
        >
          Featured Projects
        </h2>

        <Masonry columnsCount={3} gutter="24px">
          {projects.map((project, idx) => (
            <ProjectCard key={idx} project={project} />
          ))}
        </Masonry>
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: typeof projects[0] }) {
  return (
    <div className="glass rounded-xl overflow-hidden group hover:scale-[1.02] transition-all duration-300">
      {/* Image */}
      <div className="relative h-64 overflow-hidden">
        <img 
          src={project.image} 
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div 
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
          style={{ 
            background: `linear-gradient(180deg, transparent 0%, ${project.color}40 100%)` 
          }}
        ></div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-4">
        <h3 className="text-2xl" style={{ color: 'var(--neuro-white)' }}>
          {project.title}
        </h3>
        <p style={{ color: 'var(--neuro-silver)' }}>
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 rounded-full text-sm"
              style={{
                background: 'rgba(255, 255, 255, 0.1)',
                color: 'var(--neuro-white)',
                border: '1px solid rgba(255, 255, 255, 0.2)'
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 pt-4">
          <button
            className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg transition-all hover:scale-105"
            style={{
              background: project.color,
              color: 'var(--neuro-white)',
              boxShadow: `0 0 20px ${project.color}80`
            }}
          >
            <ExternalLink size={18} />
            Live Demo
          </button>
          <button
            className="px-4 py-3 rounded-lg transition-all hover:scale-105"
            style={{
              border: `1px solid ${project.color}`,
              color: project.color
            }}
          >
            <Github size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
