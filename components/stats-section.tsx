export function StatsSection() {
  const stats = [
    {
      number: "64+",
      label: "Total Wordlists",
      description:
        "Many desktop publishing packages and web page editors now use Vocafy as their default learning tool.",
    },
    {
      number: "64+",
      label: "Total Users",
      description: "Growing community of learners improving their vocabulary every day.",
    },
    {
      number: "1000+",
      label: "Total words learned",
      description: "Thousands of words mastered by our dedicated learners.",
    },
  ]

  return (
    <section id="stats" className="py-20 relative">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 text-white">Current Numbers</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="relative group">
              {/* Glow effect on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative bg-gray-900/50 backdrop-blur-sm border border-cyan-500/20 rounded-2xl p-8 text-center hover:border-cyan-500/50 transition-all duration-300">
                <div className="text-5xl font-bold text-cyan-400 mb-2">{stat.number}</div>
                <div className="text-xl font-semibold text-white mb-3">{stat.label}</div>
                <p className="text-sm text-gray-400 leading-relaxed">{stat.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
