import { Sparkles } from "lucide-react"

const HeroSection = () => {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[url('/car2.png')] bg-cover bg-center bg-no-repeat">
      <div className="relative z-10 flex min-h-screen w-full items-end px-12 pb-24 pt-28">
        <div className="flex w-full items-end justify-between gap-10">
          
          {/* Left content */}
          <div className="text-left">
            <div className="mb-4 inline-flex items-center rounded-full bg-zinc-300/20 px-4 py-1 text-sm font-medium text-zinc-50 backdrop-blur-md">
              <Sparkles className="mr-1 h-3.5 w-3.5" />
              Your Journey, Elevated
            </div>

            <h1 className="text-6xl font-bold leading-none tracking-tight text-white md:text-7xl lg:text-8xl">
              <span className="text-zinc-500">Premium</span> car,
              <br />
              rental
            </h1>
          </div>

          {/* Right content */}
          <div className="mb-12 max-w-sm text-left">
            <p className="text-base leading-relaxed text-gray-200 md:text-lg">
              Unlock unparalleled freedom with our premium car rental service.
              Experience luxury, comfort, and seamless booking.
            </p>
          </div>

        </div>
      </div>
    </section>
  )
}

export default HeroSection