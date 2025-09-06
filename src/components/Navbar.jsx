import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-white/40 backdrop-blur-md shadow-md border-b border-gray-200 z-50">
      <div className="max-w-6xl mx-auto px-6 py-3 flex justify-between items-center">
        <h1 className="text-2xl font-extrabold text-gray-800 tracking-wide">
          UserData
        </h1>

        <div className="flex space-x-6 text-gray-700 font-medium">
          <Link
            to="/"
            className="relative hover:text-gray-900 transition duration-300 after:content-[''] after:absolute after:w-0 after:h-[2px] after:left-0 after:-bottom-1 after:bg-gray-700 hover:after:w-full after:transition-all after:duration-300"
          >
            Home
          </Link>
          <Link
            to="/register"
            className="relative hover:text-gray-900 transition duration-300 after:content-[''] after:absolute after:w-0 after:h-[2px] after:left-0 after:-bottom-1 after:bg-gray-700 hover:after:w-full after:transition-all after:duration-300"
          >
            Register
          </Link>
          <Link
            to="/login"
            className="relative hover:text-gray-900 transition duration-300 after:content-[''] after:absolute after:w-0 after:h-[2px] after:left-0 after:-bottom-1 after:bg-gray-700 hover:after:w-full after:transition-all after:duration-300"
          >
            Login
          </Link>
        </div>
      </div>
    </nav>
  );
}
