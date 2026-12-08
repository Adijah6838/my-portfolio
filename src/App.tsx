import './App.css';

function App() {
  const projects = [
    {
      title: "?? LOGITRACK",
      subtitle: "Enterprise Logistics Platform",
      description: "A multi-tenant logistics management system featuring real-time WebSocket tracking, automated driver allocation, and transactional inventory validation to prevent overselling.",
      tech: ["React", "Node.js", "PostgreSQL", "WebSockets"],
      link: "http://localhost:5173", 
      color: "#38bdf8"
    },
    {
      title: "?? FinRecon",
      subtitle: "Financial Reconciliation System",
      description: "A financial platform that imports CSV/JSON transactions, runs a matching engine based on amount and date tolerances, and provides immutable audit trails with CSV/PDF exports.",
      tech: ["React", "Node.js", "PostgreSQL", "JWT Auth"],
      link: "http://localhost:5174", 
      color: "#22c55e"
    },
    {
      title: "?? STREAMOPS",
      subtitle: "Media Asset Workflow Platform",
      description: "A microservices-based media processing queue. Features a Go background worker for job idempotency, Rust for metadata validation, and Python for asset analytics.",
      tech: ["React", "Go", "Rust", "Python", "FastAPI"],
      link: "http://localhost:5175", 
      color: "#a855f7"
    },
    {
      title: "??? Marketplace",
      subtitle: "Multi-Vendor E-Commerce Platform",
      description: "A marketplace with multi-vendor cart splitting, idempotent checkout, and PostgreSQL row-level locking to prevent overselling the last item.",
      tech: ["React", "Node.js", "PostgreSQL"],
      link: "http://localhost:5174",
      color: "#f59e0b"
    }
  ];

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#0f172a', color: '#f8fafc', fontFamily: 'system-ui, -apple-system, sans-serif', padding: '50px 20px' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h1 style={{ fontSize: '48px', margin: '0 0 10px 0', background: 'linear-gradient(to right, #38bdf8, #a855f7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Full-Stack Enterprise Developer
          </h1>
          <p style={{ fontSize: '18px', color: '#94a3b8', maxWidth: '600px', margin: '0 auto', lineHeight: '1.6' }}>
            Specializing in scalable microservices, financial systems, and real-time data visualization. 
            Below are some of my recent full-stack architecture projects.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
          {projects.map((project, index) => (
            <div key={index} style={{ 
              backgroundColor: '#1e293b', 
              borderRadius: '12px', 
              padding: '30px', 
              boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.3)',
              borderTop: `4px solid ${project.color}`,
              display: 'flex',
              flexDirection: 'column',
            }}>
              <h2 style={{ margin: '0 0 5px 0', fontSize: '24px' }}>{project.title}</h2>
              <h3 style={{ margin: '0 0 15px 0', fontSize: '14px', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '1px' }}>{project.subtitle}</h3>
              
              <p style={{ color: '#cbd5e1', lineHeight: '1.6', flex: 1, marginBottom: '20px', fontSize: '15px' }}>
                {project.description}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '25px' }}>
                {project.tech.map((t, i) => (
                  <span key={i} style={{ fontSize: '12px', backgroundColor: '#334155', padding: '4px 10px', borderRadius: '20px', color: '#e2e8f0' }}>
                    {t}
                  </span>
                ))}
              </div>

              <a href={project.link} target="_blank" rel="noopener noreferrer" style={{ 
                display: 'block', 
                textAlign: 'center', 
                padding: '12px', 
                backgroundColor: project.color, 
                color: 'white', 
                textDecoration: 'none', 
                borderRadius: '6px', 
                fontWeight: 'bold' 
              }}>
                View Live App
              </a>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '80px', color: '#64748b', fontSize: '14px' }}>
          <p>Built with React & TypeScript. Architecture features Node.js, Go, Rust, and PostgreSQL.</p>
        </div>

      </div>
    </div>
  );
}

export default App;
