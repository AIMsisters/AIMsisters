const videos = [
  {
    title: "Fun Bible Stories",
    image: "/video1.jpg",
  },
  {
    title: "Encouraging Message",
    image: "/video2.jpg",
  },
  {
    title: "New Cartoon Episode",
    image: "/video3.jpg",
  },
]

const Videos = () => {
  return (
    <section className="bg-[#fdf3ef] py-16 px-4">

      <div className="max-w-6xl mx-auto">

        {/* TITLE */}
        <div className="text-center mb-10">
          <h2 className="text-xl md:text-2xl font-semibold text-[#6b4f4f]">
            Watch Our Latest Videos
          </h2>

          {/* LINE DECOR */}
          <div className="flex items-center justify-center gap-3 mt-3">
            <div className="w-10 h-[2px] bg-[#e6b89c]"></div>
            <div className="w-10 h-[2px] bg-[#e6b89c]"></div>
          </div>
        </div>

        {/* CARDS */}
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">

          {videos.map((video, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition overflow-hidden"
            >

              {/* IMAGE + PLAY */}
              <div className="relative">
                <img
                  src={video.image}
                  alt={video.title}
                  className="w-full h-40 object-cover"
                />

                {/* PLAY BUTTON */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-white/80 backdrop-blur-md rounded-full p-4 hover:scale-110 transition">
                    ▶
                  </div>
                </div>
              </div>

              {/* TITLE */}
              <div className="p-4 text-center">
                <p className="text-sm font-medium text-[#5c4a4a]">
                  {video.title}
                </p>
              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  )
}

export default Videos