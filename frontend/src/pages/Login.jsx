import { useState } from "react";
import { saveToken } from "../utils/auth";
import { useNavigate } from "react-router-dom";
import APICallVisualizer from "../components/APICallVisualizer";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [apiCalls, setApiCalls] = useState([]);
  const navigate = useNavigate();

  const addApiCall = (call) => {
    setApiCalls(prev => [call, ...prev]);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const backendUrl = import.meta.env?.VITE_BACKEND_URL || "http://localhost:3000";
    const url = `${backendUrl}/auth/login`;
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
      console.log("🚀 Attempting login to:", url);
      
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
        console.log("✅ Login successful, saving token");
        saveToken(data.token);
        navigate("/dashboard");
      } else {
        setError(data.error || data.message || "Login failed");
      }
    } catch (err) {
      console.error("❌ Login error:", err);
      addApiCall({
        ...callStart,
        status: 0,
        error: err.message
      });
      setError("Something went wrong - check if backend server is running");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">🔐 JWT Authentication Demo</h1>
          <p className="text-gray-600">Login to see JWT tokens and API calls in action</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Login Form */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <form onSubmit={handleLogin}>
              <h2 className="text-2xl font-bold mb-6 text-center">🚪 Login</h2>
              
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
                  <div className="flex items-center">
                    <span className="mr-2">❌</span>
                    {error}
                  </div>
                </div>
              )}
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    👤 Username
                  </label>
                  <input
                    type="text"
                    placeholder="Enter username"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                    placeholder="Enter password"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={loading}
                  />
                </div>
                
                <button
                  type="submit"
                  disabled={loading || !username || !password}
                  className="w-full bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
                >
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Logging in...
                    </>
                  ) : (
                    "🚀 Login"
                  )}
                </button>
              </div>
            </form>

            {/* Demo Instructions */}
            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <h3 className="font-semibold text-blue-800 mb-2">💡 Demo Instructions</h3>
              <div className="text-sm text-blue-700 space-y-1">
                <p>1. Register a new user first (if you haven't)</p>
                <p>2. Use those credentials to login</p>
                <p>3. Watch the API calls and JWT token visualization</p>
                <p>4. Explore the dashboard to see token details</p>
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
                  API calls will appear here when you attempt to login
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Navigation */}
        <div className="text-center mt-8">
          <p className="text-gray-600">
            Don't have an account?{" "}
            <button
              onClick={() => navigate("/register")}
              className="text-blue-500 hover:text-blue-700 font-medium"
            >
              Register here
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}