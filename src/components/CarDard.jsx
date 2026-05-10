import { Book } from "lucide-react"
import BookNowButton from "./BookNowButton"


const CarDard = ({ image ,name}) => {
  return <div style={{
        backgroundImage: `url(${image})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }} className="h-[400px] lg:h-[380px] rounded cursor-pointer flex flex-col justify-between hover:-translate-y-1 transition-all duration-300 ease-in-out">
    <div className="bg-gradient-to-b w-full from-zinc-950 to-transparent p-7">
        <h2 className="text-3x1 clash-display">
          {name}
        </h2>
        </div>
<div className="bottom-0 bg-gradient-to-t w-full from-zinc-950 to-transparent centered-row justify-between p-7">
    <p className="text-lg clash-display">$150/day</p>
    <BookNowButton/>
    </div>

  </div>
}

export default CarDard
