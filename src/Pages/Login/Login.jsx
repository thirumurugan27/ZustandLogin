import React, {useState} from "react";
import useUserStore from "../../Store/store";
import { useNavigate } from "react-router-dom";

function Login() {
  const {setUser} = useUserStore();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const nav=useNavigate();
  const user = {name, email};

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-md bg-white rounded-lg shadow-md overflow-hidden">
        <div className="px-6 py-5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
          <h2 className="text-xl font-semibold">User Profile</h2>
          <p className="text-sm opacity-90 mt-1">
            Set or remove a local user (Zustand)
          </p>
        </div>

        <div className="p-6">
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Name
            </label>
            <input
              type="text"
              placeholder="Enter name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="text"
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div className="flex gap-3">
            <button
              onClick={() =>{setUser({name, email}), nav("/home");}}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-md shadow-sm transition"
            >
              Login
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Login;
