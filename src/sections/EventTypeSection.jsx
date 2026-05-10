import { ArrowRight } from "lucide-react"
import CarDard from "../components/CarDard"

import { carUsageCategories } from "../assets/assets"
const EventTypeSection = () => {
  return (
    <section className="section-padding bg-black">
      <div className="mx-auto mb-24 max-w-7xl">
        <div className="mb-20 flex items-end justify-between">
          <div>
            <h2 className="max-w-2xl text-5xl font-bold leading-tight tracking-tight text-white md:text-6xl">
              Perfect Ride for Every Occasion
            </h2>

            <p className="mt-6 max-w-md text-zinc-400">
              Find the ideal car for your business needs, family adventures, or
              special moments.
            </p>
          </div>

          <button className="hidden h-fit items-center gap-2 rounded-full border border-transparent bg-blue-300 px-5 py-3 text-zinc-800 transition-all duration-200 ease-out hover:border-zinc-100 hover:bg-transparent hover:text-zinc-200 md:flex">
            Explore Now
            <ArrowRight className="w-5" />
          </button>
        </div>

        <div className="grid gap-2 md:grid-cols-2 lg:grid-cols-4">
          {carUsageCategories.map((event,index)=>(
            <CarDard key={index} {...event} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default EventTypeSection