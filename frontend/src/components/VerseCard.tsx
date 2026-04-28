import { useEffect, useState } from "react"

const verses = [
  {
    text: "I can do all things through Christ who strengthens me.",
    ref: "Philippians 4:13",
  },
  {
    text: "The Lord is my shepherd; I shall not want.",
    ref: "Psalm 23:1",
  },
  {
    text: "Trust in the Lord with all your heart.",
    ref: "Proverbs 3:5",
  },
  {
    text: "With God all things are possible.",
    ref: "Matthew 19:26",
  },
]

const DailyVerse = () => {
  const [verse, setVerse] = useState(verses[0])

  useEffect(() => {
    const today = new Date().getDate()
    const index = today % verses.length
    setVerse(verses[index])
  }, [])

  return (
    <section className="bg-[#fdf3ef] py-16 px-4">

      <div className="max-w-2xl mx-auto">

        {/* CARD */}
        <div className="relative bg-[#fffaf7] rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.1)] border border-[#f3d6c6] px-8 py-10 text-center">

          {/* CORNER DECORATIONS */}
          <span className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-[#e6b89c] rounded-tl-md"></span>
          <span className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-[#e6b89c] rounded-tr-md"></span>
          <span className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-[#e6b89c] rounded-bl-md"></span>
          <span className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-[#e6b89c] rounded-br-md"></span>

          {/* TITLE */}
          <h3 className="text-lg font-semibold text-[#6b4f4f] mb-4 tracking-wide">
            Daily Bible Verse
          </h3>

          {/* DIVIDER LINE */}
          <div className="w-16 h-[2px] bg-[#e6b89c] mx-auto mb-6 rounded-full"></div>

          {/* VERSE */}
          <p className="italic text-[#5c4a4a] text-base leading-relaxed px-4">
            “{verse.text}”
          </p>

          {/* REFERENCE */}
          <p className="mt-4 text-sm text-[#a38b8b]">
            — {verse.ref}
          </p>

          {/* SHARE BUTTON */}
          <button className="absolute bottom-4 right-4 flex items-center gap-1 text-xs px-3 py-1.5 rounded-md border border-[#e6b89c] text-[#6b4f4f] hover:bg-[#f9ece5] transition">
            🔗 Share
          </button>

        </div>

      </div>

    </section>
  )
}

export default DailyVerse