import { useNavigate } from "react-router-dom";
import { isLoggedIn } from "../utils/auth";

export default function Home() {
  const navigate = useNavigate();
  const loggedIn = isLoggedIn();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-4xl mx-auto text-center">
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="text-6xl mb-6">🔐</div>
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            JWT Authentication Demo
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Complete visual demonstration of JSON Web Token authentication
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="p-6 bg-blue-50 rounded-lg">
              <div className="text-3xl mb-3">🔍</div>
              <h3 className="font-semibold text-blue-800 mb-2">JWT Visualization</h3>
              <p className="text-sm text-blue-600">
                See header, payload, and signature decoded in real-time
              </p>
            </div>
            
            <div className="p-6 bg-green-50 rounded-lg">
              <div className="text-3xl mb-3">🌐</div>
              <h3 className="font-semibold text-green-800 mb-2">API Monitoring</h3>
              <p className="text-sm text-green-600">
                Watch all HTTP requests and responses live
              </p>
            </div>
            
            <div className="p-6 bg-purple-50 rounded-lg">
              <div className="text-3xl mb-3">🔄</div>
              <h3 className="font-semibold text-purple-800 mb-2">Auth Flow</h3>
              <p className="text-sm text-purple-600">
                Complete registration, login, and protected route flow
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {loggedIn ? (
              <div className="space-y-4">
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <p className="text-green-800 font-medium">✅ You are already logged in!</p>
                </div>
                <button
                  onClick={() => navigate("/dashboard")}
                  className="bg-blue-500 text-white px-8 py-3 rounded-lg text-lg font-medium hover:bg-blue-600 transition-colors"
                >
                  🎯 Go to Dashboard
                </button>
              </div>
            ) : (
              <div className="space-x-4">
                <button
                  onClick={() => navigate("/register")}
                  className="bg-green-500 text-white px-8 py-3 rounded-lg text-lg font-medium hover:bg-green-600 transition-colors"
                >
                  📝 Register
                </button>
                <button
                  onClick={() => navigate("/login")}
                  className="bg-blue-500 text-white px-8 py-3 rounded-lg text-lg font-medium hover:bg-blue-600 transition-colors"
                >
                  🚪 Login
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Technical Details */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">🛠️ Technical Stack</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div className="p-3 bg-gray-50 rounded">
              <div className="font-semibold text-gray-700">Frontend</div>
              <div className="text-gray-600">React + Vite</div>
            </div>
            <div className="p-3 bg-gray-50 rounded">
              <div className="font-semibold text-gray-700">Backend</div>
              <div className="text-gray-600">Node.js + Express</div>
            </div>
            <div className="p-3 bg-gray-50 rounded">
              <div className="font-semibold text-gray-700">Auth</div>
              <div className="text-gray-600">JWT + bcrypt</div>
            </div>
            <div className="p-3 bg-gray-50 rounded">
              <div className="font-semibold text-gray-700">Styling</div>
              <div className="text-gray-600">Tailwind CSS</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}