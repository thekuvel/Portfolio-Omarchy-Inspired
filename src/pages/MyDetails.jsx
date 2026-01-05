import { Link } from 'react-router-dom'
import BackButton from '../components/BackButton.jsx'

export default function MyDetails() {
  return (
    <div className="min-h-screen w-full bg-black text-white px-10 py-8 font-['Montserrat',sans-serif]">
      {/* Back */}

      <BackButton />

      <div className="flex gap-10">
        {/* Profile image */}
        <div className="shrink-0">
          <img
            src="/images/my-details.png"
            alt="profile"
            className="w-72 h-96 object-cover rounded-2xl"
          />
        </div>

        {/* Right content */}
        <div className="flex-1">
          <h1 className="text-4xl font-semibold mb-8">My spec sheet</h1>

          {/* Cards row */}
          <div className="grid grid-cols-4 gap-6">
            {/* About */}
            <div className="border border-white/20 rounded-xl p-6">
              <h2 className="text-xl font-semibold mb-4">About me</h2>
              <p className="text-sm text-gray-300 leading-relaxed">
                I'm Kumaravel, a full stack developer with 6 years of experience
                designing and building applications. I enjoy crafting visually
                appealing, user-friendly interfaces while developing reliable
                and scalable solutions from front-end to back-end.
              </p>
              <span className="block mt-4 text-sm text-gray-400 cursor-pointer">
                more...
              </span>
            </div>

            {/* Education */}
            <div className="border border-white/20 rounded-xl p-6">
              <h2 className="text-xl font-semibold">Education</h2>
            </div>

            {/* Experience */}
            <div className="border border-white/20 rounded-xl p-6">
              <h2 className="text-xl font-semibold">Experience</h2>
            </div>

            {/* Certifications */}
            <div className="border border-white/20 rounded-xl p-6">
              <h2 className="text-xl font-semibold">Certifications</h2>
            </div>
          </div>

          {/* Bottom actions */}
          <div className="grid grid-cols-2 gap-6 mt-8">
            <Link
              to="/projects"
              className="flex items-center justify-center gap-3 border border-white/20 rounded-xl py-5 hover:bg-white/5 transition"
            >
              <img
                src="icons/ship-white.png"
                alt="projects"
                className="w-5 h-5"
              />
              Projects
            </Link>

            <button className="flex items-center justify-center gap-3 border border-white/20 rounded-xl py-5 hover:bg-white/5 transition">
              <img
                src="icons/cloud-download-white.png"
                alt="download"
                className="w-5 h-5 "
              />
              Download Resume
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
