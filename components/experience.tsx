export default function Experience() {
  return (
    <section className="py-20 px-4 bg-card/50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold mb-12">Experience</h2>

        <div className="space-y-8">
          <div className="bg-background rounded-lg p-6 border border-border hover:border-primary/50 transition-colors">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
              <div>
                <h3 className="text-xl font-semibold text-primary">Java Intern</h3>
                <p className="text-muted-foreground">Technical Hub, Kakinada</p>
              </div>
              <span className="text-sm text-muted-foreground mt-2 md:mt-0">Aug 2024 - Nov 2024</span>
            </div>

            <ul className="space-y-2 text-muted-foreground">
              <li className="flex gap-3">
                <span className="text-primary">•</span>
                <span>Conducted workshops on Java, OOP, and DSA for 250+ students</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary">•</span>
                <span>Guided 30+ students in completing projects and improving problem-solving</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary">•</span>
                <span>Collaborated with faculty to boost student performance by 30%</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
