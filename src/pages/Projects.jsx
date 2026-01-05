import BackButton from '../components/BackButton.jsx'

export default function Projects() {
  return (
    <div className="min-h-screen w-full bg-black text-white px-10 py-8 font-['Montserrat',sans-serif]">
      {/* Back */}
      <BackButton />

      {/* Title */}
      <h1 className="text-4xl font-semibold text-center mb-12">Projects</h1>

      {/* Cards */}
      <div className="grid grid-cols-3 gap-10 max-w-7xl mx-auto">
        {/* SteamKafe */}
        <div className="border border-white/30 rounded-xl overflow-hidden">
          <div className="relative">
            <img
              src="images/steamkafe-project-cover.png"
              alt="SteamKafe"
              className="h-[420px] w-full object-cover"
            />
            <span className="absolute top-4 left-4 text-lg font-semibold bg-black p-2 border border-none rounded">
              SteamKafe
            </span>
          </div>

          <div className="p-4 flex flex-wrap gap-2">
            {[
              'Inventory',
              'Vendors',
              'Alerts',
              'Sales',
              'Wastage',
              'Low stock',
            ].map((tag) => (
              <span
                key={tag}
                className="bg-purple-300 text-black text-sm px-3 py-1 rounded-md"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Quwad */}
        <div className="border border-white/30 rounded-xl overflow-hidden">
          <div className="relative">
            <img
              src="images/quwad-project-cover.png"
              alt="Quwad"
              className="h-[420px] w-full object-cover"
            />
            <span className="absolute top-4 left-4 text-lg font-semibold bg-black p-2 border border-none rounded">
              Quwad
            </span>
          </div>

          <div className="p-4 flex flex-wrap gap-2">
            {['Licenses', 'Subs', 'Rate limit', 'Multi App'].map((tag) => (
              <span
                key={tag}
                className="bg-purple-300 text-black text-sm px-3 py-1 rounded-md"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Arena Ground */}
        <div className="border border-white/30 rounded-xl overflow-hidden">
          <div className="relative">
            <img
              src="images/arena-ground-project-cover.png"
              alt="Arena Ground"
              className="h-[420px] w-full object-cover"
            />
            <span className="absolute top-4 left-4 text-lg font-semibold bg-black p-2 border border-none rounded">
              Arena Ground
            </span>
          </div>

          <div className="p-4 flex flex-wrap gap-2">
            {['Booking', 'Fixtures'].map((tag) => (
              <span
                key={tag}
                className="bg-purple-300 text-black text-sm px-3 py-1 rounded-md"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
