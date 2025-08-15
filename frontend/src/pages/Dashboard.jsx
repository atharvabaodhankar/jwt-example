import { useEffect, useState } from "react";
import { getToken, removeToken } from "../utils/auth";
import { useNavigate } from "react-router-dom";
import JWTVisualizer from "../components/JWTVisualizer";
import APICallVisualizer from "../components/APICallVisualizer";

export default function Dashboard() {
  const [data, setData] = useState("");
  const [token, setTokenState] = useState("");
  const [apiCalls, setApiCalls] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const addApiCall = (call) => {
    setApiCalls((prev) => [call, ...prev]);
  };

  const handleLogout = () => {
    removeToken();
    navigate("/login");
  };

  const fetchUserData = async () => {
    const currentToken = getToken();
    if (!currentToken) {
      navigate("/login");
      return;
    }

    const backendUrl =
      import.meta.env?.VITE_BACKEND_URL || "http://localhost:3000";
    const url = `${backendUrl}/me`;

    const callStart = {
      method: "GET",
      url,
      timestamp: new Date().toLocaleTimeString(),
      requestHeaders: { Authorization: `Bearer ${currentToken}` },
      status: null,
      response: null,
      error: null,
    };

    try {
      const res = await fetch(url, {
        headers: { Authorization: `Bearer ${currentToken}` },
      });

      const responseData = await res.json();

      addApiCall({
        ...callStart,
        status: res.status,
        response: responseData,
      });

      if (responseData.message) {
        setData(responseData.message);
      } else {
        navigate("/login");
      }
    } catch (error) {
      addApiCall({
        ...callStart,
        status: 0,
        error: error.message,
      });
      navigate("/login");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const currentToken = getToken();
    setTokenState(currentToken);
    fetchUserData();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">
                🎯 JWT Dashboard
              </h1>
              <p className="text-gray-600 mt-1">
                Complete JWT Authentication Demonstration
              </p>
            </div>
            <button
              onClick={handleLogout}
              className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition-colors"
            >
              🚪 Logout
            </button>
          </div>
        </div>

        {/* User Info */}
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
          <h2 className="text-xl font-semibold mb-4">👤 User Information</h2>
          {loading ? (
            <div className="flex items-center space-x-2">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500"></div>
              <span>Loading user data...</span>
            </div>
          ) : (
            <div className="bg-green-50 p-4 rounded-lg">
              <p className="text-green-800 font-medium">{data}</p>
            </div>
          )}
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* JWT Visualizer */}
          <div>
            <JWTVisualizer token={token} />
          </div>

          {/* API Call History */}
          <div>
            <APICallVisualizer calls={apiCalls} />
          </div>
        </div>

        {/* Authentication Flow Explanation */}
        <div className="bg-white p-6 rounded-lg shadow-md mt-6">
          <h2 className="text-xl font-semibold mb-4">🔄 Authentication Flow</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl mb-2">1️⃣</div>
              <h3 className="font-semibold text-blue-800">Login</h3>
              <p className="text-sm text-blue-600 mt-1">
                Send credentials to /auth/login
              </p>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl mb-2">2️⃣</div>
              <h3 className="font-semibold text-green-800">Receive JWT</h3>
              <p className="text-sm text-green-600 mt-1">
                Server returns signed JWT token
              </p>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-2xl mb-2">3️⃣</div>
              <h3 className="font-semibold text-purple-800">
                Access Protected
              </h3>
              <p className="text-sm text-purple-600 mt-1">
                Include JWT in Authorization header
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
