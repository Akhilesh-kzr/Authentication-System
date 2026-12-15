import { useNavigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

function Dashboard() {

  const { user, logout } = useAuth();

  const navigate = useNavigate();

  function handleLogout() {

    logout();

    navigate("/login");
  }

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Navbar */}

      <nav className="bg-white shadow">

        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">

          <h1 className="text-2xl font-bold text-blue-600">
            My Dashboard
          </h1>

          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-5 py-2 rounded-lg hover:bg-red-600 transition"
          >
            Logout
          </button>

        </div>

      </nav>

      {/* Dashboard */}

      <div className="max-w-4xl mx-auto px-6 py-10">

        <div className="bg-white rounded-2xl shadow-lg p-8">

          <h2 className="text-3xl font-bold text-gray-800 mb-6">
            Welcome, {user.username}! 
          </h2>

          <div className="space-y-4">

            <div className="bg-gray-50 p-4 rounded-lg">

              <p className="text-sm text-gray-500">
                Username
              </p>

              <p className="text-lg font-semibold">
                {user.username}
              </p>

            </div>

            <div className="bg-gray-50 p-4 rounded-lg">

              <p className="text-sm text-gray-500">
                Email
              </p>

              <p className="text-lg font-semibold">
                {user.email}
              </p>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;