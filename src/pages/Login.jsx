export default function Login() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-gray-100 via-gray-200 to-gray-300 px-4">
            <div className="w-full max-w-md bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl shadow-xl p-8 border border-gray-300">
                <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
                    Login
                </h2>

                <form className="space-y-5">
                    <input
                        type="email"
                        placeholder="Email"
                        className="w-full border border-gray-300 p-3 rounded-lg bg-white text-gray-800 focus:ring-2 focus:ring-gray-400 focus:outline-none transition"
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        className="w-full border border-gray-300 p-3 rounded-lg bg-white text-gray-800 focus:ring-2 focus:ring-gray-400 focus:outline-none transition"
                    />
                    <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-gray-700 to-gray-500 text-white py-3 rounded-lg font-semibold shadow-md hover:from-gray-600 hover:to-gray-400 transition duration-300"
                    >
                        Login
                    </button>
                </form>
            </div>
        </div>
    );
}
