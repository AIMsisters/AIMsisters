import Hero from "./Hero"
import VerseCard from "./VerseCard"
import Videos from "./Videos"



const Home = () => {
  return (
    <div className="pt-28 min-h-screen bg-gradient-to-br from-[#2b0036] via-[#7b1fa2] to-[#ff4da6]">
      <Hero />
      <VerseCard />
      <Videos /> 
    </div>
  )
}

export default Home