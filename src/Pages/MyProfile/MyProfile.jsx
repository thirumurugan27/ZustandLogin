// ...existing code...
import React, {useState, useEffect} from "react";
import useUserStore from "../../Store/store";

function MyProfile() {
  const {name, setUser} = useUserStore();
  
  const [nameInput, setNameInput] = useState(name || "");
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="w-full max-w-md bg-white rounded-lg shadow-md p-6">
        <div className="mb-6">
          <span className="text-sm text-gray-500 block">Current User</span>
          <span className="text-2xl font-semibold text-gray-900 block mt-1">
            {name || "Guest"}
          </span>
        </div>

        <label className="block text-sm font-medium text-gray-700 mb-2">
          Name
        </label>
        <input
          type="text"
          value={nameInput}
          onChange={(e) => setNameInput(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <div className="mt-4 flex justify-end gap-2">
          <button
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
            onClick={() => {
              setUser({name: nameInput});
            }}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}

export default MyProfile;
// ...existing code...
