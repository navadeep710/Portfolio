export default function About() {
  return (
    <section className="py-20 px-4 bg-card/50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold mb-8">About Me</h2>

        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <p className="text-lg text-muted-foreground mb-4 leading-relaxed">
              I'm a passionate Computer Science student at Aditya Engineering College with expertise in Full Stack
              Development, Cloud, and DevOps. I'm driven to innovate and deliver impactful real-world solutions.
            </p>
            <p className="text-lg text-muted-foreground mb-4 leading-relaxed">
              With certifications in AWS, Red Hat, and ServiceNow, I combine theoretical knowledge with practical
              experience in building scalable applications.
            </p>
          </div>

          <div className="space-y-4">
            <div className="bg-background rounded-lg p-4 border border-border">
              <h3 className="font-semibold text-primary mb-2">Location</h3>
              <p className="text-muted-foreground">Tirupati, Andhra Pradesh, India</p>
            </div>
            <div className="bg-background rounded-lg p-4 border border-border">
              <h3 className="font-semibold text-primary mb-2">Education</h3>
              <p className="text-muted-foreground">B.Tech (CSE) - Aditya Engineering College</p>
              <p className="text-sm text-muted-foreground">CGPA: 8.62 (2022–2026)</p>
            </div>
            <div className="bg-background rounded-lg p-4 border border-border">
              <h3 className="font-semibold text-primary mb-2">Contact</h3>
              <p className="text-muted-foreground">navadeepkamana@gmail.com</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
