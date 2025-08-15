import { useState } from "react";
import { useNavigate } from "react-router-dom";
import APICallVisualizer from "../components/APICallVisualizer";

export default function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [apiCalls, setApiCalls] = useState([]);
  const navigate = useNavigate();

  const addApiCall = (call) => {
    setApiCalls(prev => [call, ...prev]);
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    const backendUrl = import.meta.env?.VITE_BACKEND_URL || "http://localhost:3000";
    const url = `${backendUrl}/auth/register`;
    const requestBody = { username, password };
    
    const callStart = {
      method: 'POST',
      url,
      timestamp: new Date().toLocaleTimeString(),
      requestHeaders: { "Content-Type": "application/json" },
      requestBody,
      status: null,
      response: null,
      error: null
    };

    try {
      console.log("🚀 Attempting registration to:", url);
      
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestBody),
      });

      const data = await res.json();
      console.log("📥 Response:", { status: res.status, data });

      addApiCall({
        ...callStart,
        status: res.status,
        response: data
      });

      if (res.ok) {
        setMessage("✅ Registered successfully! You can now login.");
        setUsername("");
        setPassword("");
        console.log("✅ Registration successful");
      } else {
        setMessage(`❌ ${data.error || data.message || "Registration failed"}`);
      }
    } catch (err) {
      console.error("❌ Registration error:", err);
      addApiCall({
        ...callStart,
        status: 0,
        error: err.message
      });
      setMessage("❌ Something went wrong - check if backend server is running");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">📝 User Registration</h1>
          <p className="text-gray-600">Create a new account to test JWT authentication</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Registration Form */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <form onSubmit={handleRegister}>
              <h2 className="text-2xl font-bold mb-6 text-center">🆕 Create Account</h2>
              
              {message && (
                <div className={`border px-4 py-3 rounded mb-4 ${
                  message.includes('✅') 
                    ? 'bg-green-50 border-green-200 text-green-700' 
                    : 'bg-red-50 border-red-200 text-red-700'
                }`}>
                  {message}
                </div>
              )}
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    👤 Username
                  </label>
                  <input
                    type="text"
                    placeholder="Choose a username"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    disabled={loading}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    🔒 Password
                  </label>
                  <input
                    type="password"
                    placeholder="Choose a password"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={loading}
                  />
                </div>
                
                <button
                  type="submit"
                  disabled={loading || !username || !password}
                  className="w-full bg-green-500 text-white py-2 px-4 rounded-lg hover:bg-green-600 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
                >
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Creating account...
                    </>
                  ) : (
                    "🚀 Register"
                  )}
                </button>
              </div>
            </form>

            {/* Demo Info */}
            <div className="mt-6 p-4 bg-green-50 rounded-lg">
              <h3 className="font-semibold text-green-800 mb-2">ℹ️ Registration Info</h3>
              <div className="text-sm text-green-700 space-y-1">
                <p>• Passwords are hashed with bcrypt</p>
                <p>• Users are stored in memory (demo only)</p>
                <p>• Username must be unique</p>
                <p>• After registration, use login page</p>
              </div>
            </div>
          </div>

          {/* API Call Visualizer */}
          <div>
            <APICallVisualizer calls={apiCalls} />
            
            {apiCalls.length === 0 && (
              <div className="bg-white border-2 border-gray-200 p-6 rounded-lg text-center">
                <div className="text-4xl mb-4">🌐</div>
                <h3 className="text-lg font-semibold mb-2">API Call Monitor</h3>
                <p className="text-gray-500">
                  Registration API calls will appear here
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Navigation */}
        <div className="text-center mt-8">
          <p className="text-gray-600">
            Already have an account?{" "}
            <button
              onClick={() => navigate("/login")}
              className="text-blue-500 hover:text-blue-700 font-medium"
            >
              Login here
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}