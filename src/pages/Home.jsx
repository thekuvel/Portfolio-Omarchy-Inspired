import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-[#1A1B26] text-white flex flex-col">
      {/* Top bar */}
      <div className="w-full bg-[#7fa4f7] text-black text-center text-sm py-1 tracking-wide">
        <p>H a k u n a m a t a t a</p>
      </div>

      {/* Hero */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 text-center">
        <h1 className="font-['Unbounded'] text-[clamp(3rem,8vw,6rem)] font-semibold text-lime-400">
          Kumaravel
        </h1>

        <p className="font-['Space_Mono] mt-4 text-blue-300 max-w-xl">
          Engineering aesthetic frontends with optimized backends.
        </p>

        {/* Buttons */}
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            to="https://www.linkedin.com/in/kumaravel-arkl/"
            target="_blank"
            className="flex items-center gap-2 bg-[#7fa4f7] text-black px-5 py-2 rounded-md font-medium hover:opacity-90 transition"
          >
            <img src="/icons/linkedin.png" alt="LinkedIn" className="w-4 h-4" />
            LinkedIn
          </Link>

          <Link
            to="https://github.com/thekuvel"
            target="_blank"
            className="flex items-center gap-2 bg-[#7fa4f7] text-black px-5 py-2 rounded-md font-medium hover:opacity-90 transition"
          >
            <img src="/icons/github.png" alt="GitHub" className="w-4 h-4" />
            GitHub
          </Link>

          <Link
            to="/details"
            className="flex items-center gap-2 bg-[#7fa4f7] text-black px-5 py-2 rounded-md font-medium hover:opacity-90 transition"
          >
            <img src="icons/card-stack.png" alt="Details" className="w-4 h-4" />
            My Details
          </Link>
        </div>

        <div className="mt-5">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 bg-[#7fa4f7] text-black px-6 py-2 rounded-md font-medium hover:opacity-90 transition"
          >
            <img src="icons/ship.png" alt="Projects" className="w-4 h-4" />
            Projects
          </Link>
        </div>
      </main>

      {/* Illustration strip */}
      <div className="w-full max-w-6xl mx-auto px-4">
        <img
          src="/images/a-pink-sky-artI-ilustration.png"
          alt="a pink sky artI ilustration"
          className="w-full h-[220px] object-cover rounded-md"
        />
      </div>

      {/* Footer */}
      <footer className="font-['Space_Mono'] mt-10 pb-8 text-center text-sm text-gray-300">
        Developed by Kumaravel
        <div className="hidden mt-6 flex flex-col items-center sm:flex-row sm:justify-center gap-6">
          <div className="bg-[#f5eadc] text-black px-6 py-3 rounded-md font-semibold flex items-center gap-2">
            <img
              src="/images/steamkafe-logo.png"
              alt="SteamKafe logo"
              className="max-h-10"
            />
          </div>

          <div className="bg-white text-black px-6 py-3 rounded-md font-semibold flex items-center gap-2">
            <img
              src="/images/quwad-logo.png"
              alt="Quwad logo"
              className="max-h-10"
            />
          </div>

          <div className="bg-black text-white px-6 py-3 rounded-md font-semibold flex items-center gap-2">
            <img
              src="/images/arena-ground-logo.png"
              alt="Arena ground logo"
              className="max-h-10"
            />
          </div>
        </div>
      </footer>
    </div>
  )
}
