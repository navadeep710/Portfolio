"use client"

import { useEffect, useState } from "react"
import { ArrowDown } from "lucide-react"

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20 bg-gradient-to-br from-background via-background to-card/30">
      <div className="max-w-4xl mx-auto text-center">
        {/* Profile Image */}
        <div
          className={`mb-8 transition-all duration-1000 ${isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}
        >
          <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-primary to-accent p-1">
            <div className="w-full h-full rounded-full bg-card flex items-center justify-center">
              <span className="text-5xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                KN
              </span>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div
          className={`transition-all duration-1000 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-4 text-balance">Kamana Navadeep Reddy</h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-2">Full Stack Developer & Cloud Enthusiast</p>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Building AI-powered, cloud-deployed applications with React, Flask, and AWS
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <a
              href="#projects"
              className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
            >
              View My Work
            </a>
            <a
              href="mailto:navadeepkamana@gmail.com"
              className="px-8 py-3 border border-primary text-primary rounded-lg font-semibold hover:bg-primary/10 transition-colors"
            >
              Get In Touch
            </a>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className={`transition-all duration-1000 delay-500 ${isVisible ? "opacity-100" : "opacity-0"}`}>
          <div className="flex justify-center animate-bounce">
            <ArrowDown className="text-primary" size={24} />
          </div>
        </div>
      </div>
    </section>
  )
}
