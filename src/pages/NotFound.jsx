import { Link } from "react-router-dom";

export default function NotFound() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-gray-100 via-gray-200 to-gray-300 px-4">
            <h1 className="text-8xl font-extrabold text-gray-700 drop-shadow-lg">404</h1>
            <p className="mt-4 text-lg text-gray-600">Page doesn’t exist.</p>

            <Link
                to="/"
                className="mt-6 px-6 py-2 bg-gradient-to-r from-gray-700 to-gray-500 text-white rounded-lg shadow-md hover:from-gray-600 hover:to-gray-400 transition duration-300"
            >
                Go Home
            </Link>
        </div>
    );
}
