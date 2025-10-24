export default function Projects() {
  const projects = [
    {
      title: "Nexly: AI-Powered Resource Platform",
      description: "An intelligent Chrome Extension for resource tracking with AI capabilities",
      tech: ["React.js", "AWS DynamoDB", "OpenAI APIs", "Chrome Extension"],
      highlights: [
        "Developed AI-driven Chrome Extension",
        "Integrated AWS DynamoDB for data storage",
        "Built responsive frontend with React.js",
      ],
      period: "May–June 2025",
    },
    {
      title: "SportSync: Sports Management System",
      description: "Automated scheduling system for sports events and management",
      tech: ["Java", "Swing/JavaFX", "JDBC", "MySQL"],
      highlights: [
        "Reduced event conflicts by 80%",
        "Decreased scheduling delays by 30%",
        "Built intuitive desktop UI with JavaFX",
      ],
      period: "Aug 2024",
    },
  ]

  return (
    <section className="py-20 px-4 bg-background">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold mb-12">Featured Projects</h2>

        <div className="space-y-8">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="bg-card rounded-lg p-8 border border-border hover:border-primary/50 transition-all hover:shadow-lg"
            >
              <div className="mb-4">
                <h3 className="text-2xl font-semibold text-primary mb-2">{project.title}</h3>
                <p className="text-muted-foreground">{project.description}</p>
              </div>

              <div className="mb-4">
                <h4 className="text-sm font-semibold text-foreground mb-2">Key Highlights</h4>
                <ul className="space-y-1">
                  {project.highlights.map((highlight, hIdx) => (
                    <li key={hIdx} className="text-sm text-muted-foreground flex gap-2">
                      <span className="text-accent">✓</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tech, tIdx) => (
                  <span key={tIdx} className="px-3 py-1 bg-accent/10 text-accent rounded-full text-xs font-medium">
                    {tech}
                  </span>
                ))}
              </div>

              <p className="text-xs text-muted-foreground">{project.period}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
