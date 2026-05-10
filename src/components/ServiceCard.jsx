import { ArrowRight } from "lucide-react"
import { useState } from "react"

const ServiceCard = ({ title, imageSrc, icon, description }) => {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        backgroundImage: `url(${imageSrc})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
      className="relative min-h-[430px] cursor-pointer overflow-hidden rounded-3xl bg-zinc-900 transition-all duration-500"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/70 via-transparent to-zinc-950/90" />

      <div className="relative z-10 px-7 py-7">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white">
          {icon}
        </div>

        <h2 className="m-0 text-4xl font-bold tracking-tight !text-white">
          {title}
        </h2>
      </div>

      <div
        className={`absolute inset-0 z-20 flex items-center justify-center px-8 text-center transition-all duration-500 ${
          isHovered
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-6 opacity-0"
        }`}
      >
        <p className="max-w-xs text-zinc-200">{description}</p>
      </div>

      <div className="absolute bottom-0 left-0 z-30 flex w-full justify-end bg-gradient-to-t from-zinc-950 px-7 py-7">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-zinc-100 transition-all duration-300 hover:-translate-y-1 hover:bg-sky-200">
          <ArrowRight className="-rotate-45 text-zinc-800" />
        </div>
      </div>
    </div>
  )
}

export default ServiceCard