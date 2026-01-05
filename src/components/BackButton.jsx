import { Link, useNavigate } from 'react-router-dom'

export default function BackButton() {
  let navigate = useNavigate()

  return (
    <Link
      onClick={() => navigate(-1)}
      className="flex items-center gap-2 text-gray-300 hover:text-white mb-10"
    >
      <img src="icons/back.png" alt="back" className="w-4 h-4 " />
      Back
    </Link>
  )
}
