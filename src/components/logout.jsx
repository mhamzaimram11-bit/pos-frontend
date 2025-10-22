import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Logout() {
  const { logout } = useContext(AuthContext);

  return (
    <header className="p-4 flex justify-between items-center bg-gray-100">
      <h1 className="text-xl font-bold">Admin Dashboard</h1>
      <button
        onClick={logout}
        className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
      >
        Logout
      </button>
    </header>
  );
}
