export default function Achievements() {
  const achievements = [
    {
      title: "AWS Developer Associate",
      subtitle: "Certification (DVA-C02)",
      icon: "🏆",
    },
    {
      title: "Red Hat RHCSA",
      subtitle: "Certified System Administrator",
      icon: "🎓",
    },
    {
      title: "ServiceNow CSA & CAD",
      subtitle: "Certified Associate & Administrator",
      icon: "⭐",
    },
    {
      title: "2nd Place - Red Hat India Challenge 2024",
      subtitle: "National Competition",
      icon: "🥈",
    },
    {
      title: "Top 5 - Project Space 2025",
      subtitle: "Among 700+ participants",
      icon: "🚀",
    },
    {
      title: "IT Specialist Certifications",
      subtitle: "HTML, CSS, Python, Java (Certiport)",
      icon: "✓",
    },
  ]

  return (
    <section className="py-20 px-4 bg-card/50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold mb-12">Certifications & Achievements</h2>

        <div className="grid md:grid-cols-2 gap-6">
          {achievements.map((achievement, idx) => (
            <div
              key={idx}
              className="bg-background rounded-lg p-6 border border-border hover:border-primary/50 transition-all hover:shadow-lg"
            >
              <div className="text-3xl mb-3">{achievement.icon}</div>
              <h3 className="text-lg font-semibold text-primary mb-1">{achievement.title}</h3>
              <p className="text-sm text-muted-foreground">{achievement.subtitle}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
