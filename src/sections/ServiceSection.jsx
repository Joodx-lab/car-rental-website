import { MoveRight } from "lucide-react"
import { Link } from "react-router-dom"
import ServiceCard from "../components/ServiceCard"
import {featuredServices} from "../assets/assets" 
const ServiceSection = () => {
  return (
    <section className="section-padding bg-black">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="m-0 text-5xl font-bold leading-tight tracking-tight text-white md:text-6xl">
              <span className="text-zinc-500">Our Premium Fleet &</span>
              <br />
              Services
            </h2>

            <p className="mt-6 max-w-lg text-zinc-400">
              Discover the perfect vehicle for your needs, backed by
              unparalleled service and support.
            </p>
          </div>

          <Link
            to="/fleet"
            className="mt-4 flex items-center text-sky-500 no-underline transition-colors hover:text-sky-400 sm:mt-0"
          >
            View All Cars
            <MoveRight className="ml-1 h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:px-16">
       {
        featuredServices.map((service ,index)=>(
          <ServiceCard
  key={index}{...service}
/>
        ))
       }
        </div>
      </div>
    </section>
  )
}

export default ServiceSection