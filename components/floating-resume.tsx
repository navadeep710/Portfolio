"use client"

import { Download } from "lucide-react"
import { useState } from "react"

export default function FloatingResume() {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <a
      href="/Navadeep_master_resume_2.pdf"
      download
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="fixed bottom-8 right-8 z-40 group"
    >
      <div
        className={`flex items-center gap-3 px-6 py-3 bg-primary text-primary-foreground rounded-full shadow-lg hover:shadow-xl transition-all duration-300 ${
          isHovered ? "pr-8" : ""
        }`}
      >
        <Download size={20} className="group-hover:animate-bounce" />
        <span
          className={`font-semibold overflow-hidden transition-all duration-300 ${
            isHovered ? "w-auto opacity-100" : "w-0 opacity-0"
          }`}
        >
          Resume
        </span>
      </div>
    </a>
  )
}
