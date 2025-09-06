import { useEffect, useState } from "react";

export default function Landing() {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        fetch("https://dummyjson.com/users")
            .then((res) => res.json())
            .then((data) => setUsers(data.users));
    }, []);

    return (
        <div className="min-h-screen bg-gradient-to-r from-gray-100 via-gray-200 to-gray-300 py-10">
            <div className="max-w-6xl mx-auto px-4">
                <h2 className="text-4xl font-extrabold text-center mb-10 text-gray-800">
                    Meet Our Users
                </h2>
                <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                    {users.map((user) => (
                        <div
                            key={user.id}
                            className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl shadow-md p-6 text-center 
                         hover:shadow-xl hover:scale-105 transform transition duration-300 border border-gray-200"
                        >
                            <img
                                src={user.image}
                                alt={user.firstName}
                                className="w-24 h-24 mx-auto rounded-full ring-4 ring-gray-300 mb-4"
                            />
                            <h3 className="text-lg font-semibold text-gray-800">
                                {user.firstName} {user.lastName}
                            </h3>
                            <p className="text-gray-500 text-sm">{user.email}</p>
                            <p className="mt-2 text-sm text-gray-700 font-medium">
                                {user.company?.name}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
