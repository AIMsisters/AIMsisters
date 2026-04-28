const Hero = () => {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-white/5 mix-blend-overlay"></div>
      {/* BACKGROUND BASE */}
<div className="absolute inset-0 
  bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.25),transparent_40%),
      radial-gradient(circle_at_80%_30%,rgba(255,182,193,0.25),transparent_40%),
      linear-gradient(135deg,#5a0f6b,#b83280,#ff6fa5)]" 
/>

{/* SOFT GLOW BLOBS */}
<div className="absolute top-[-50px] left-[-50px] w-72 h-72 bg-pink-300/30 rounded-full blur-3xl"></div>
<div className="absolute bottom-[-60px] right-[-40px] w-96 h-96 bg-purple-300/30 rounded-full blur-3xl"></div>
<div className="absolute top-[40%] left-[30%] w-64 h-64 bg-white/10 rounded-full blur-2xl"></div>

{/* LIGHT BEHIND IMAGE */}
<div className="absolute right-[10%] top-[20%] w-72 h-72 bg-white/20 rounded-full blur-3xl"></div>

{/* FLOATING SPARKLES */}
<div className="absolute top-20 left-10 text-pink-200 text-2xl animate-pulse">✨</div>
<div className="absolute bottom-24 right-20 text-pink-200 text-xl animate-pulse">💖</div>
<div className="absolute top-32 right-40 text-white/70 text-sm">✦</div>
<div className="absolute bottom-32 left-40 text-white/60 text-sm">✦</div>

      {/* CONTENT */}
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 
                      py-12 sm:py-16 md:py-20 
                      flex flex-col md:grid md:grid-cols-2 
                      gap-8 items-center text-white">
                        
        {/* TEXT */}
        <div className="text-center md:text-left">
         <h1 className="font-serif font-semibold leading-[1.1]
               text-1xl sm:text-2xl md:text-3xl lg:text-4xl
               tracking-tight">
               Spreading the Gospel <br />
               <span className="text-pink-200">Through Creativity</span> <br />
               & Sisterhood
          </h1>
          {/* BUTTONS */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-6 sm:mt-8 justify-center md:justify-start">

            <button className="w-fit bg-yellow-400 hover:bg-yellow-500 text-black 
                              px-5 py-2.5 sm:px-6 sm:py-3 
                              rounded-full font-semibold shadow-lg text-sm sm:text-base">
              Watch Now
            </button>

            <button className="w-fit bg-pink-500 hover:bg-pink-600 
                              px-5 py-2.5 sm:px-6 sm:py-3 
                              rounded-full font-semibold shadow-lg text-sm sm:text-base">
              Read Devotions
            </button>

          </div>
        </div>

        {/* IMAGE */}
        <div className="flex justify-center md:justify-end order-first md:order-last relative">
          <img
              src="/girls.png"
              className="w-[150px] sm:w-[200px] md:w-[240px] lg:w-[280px]
                        translate-y-6 md:translate-y-8
                        drop-shadow-[0_20px_40px_rgba(0,0,0,0.3)]"
            />
        </div>
      </div>

      {/* CURVE */}
     {/* BACK CURVE */}
      <svg className="absolute bottom-0 left-0 w-full" viewBox="0 0 1440 320">
        <path
          fill="#c175d8"
          d="M0,240C300,200,600,280,900,240C1200,200,1440,220,1440,220L1440,320L0,320Z"
        ></path>
      </svg>

      {/* FRONT CURVE */}
      <svg className="absolute bottom-0 left-0 w-full" viewBox="0 0 1440 320">
        <path
          fill="#fffaf7"
          d="M0,260C300,220,600,300,900,260C1200,220,1440,240,1440,240L1440,320L0,320Z"
        ></path>
      </svg>

    </section>
  )
}

export default Hero