import { useEffect, useState } from "react";
import { getToken, removeToken, saveToken } from "../utils/auth";
import { useNavigate } from "react-router-dom";
import JWTVisualizer from "../components/JWTVisualizer";
import APICallVisualizer from "../components/APICallVisualizer";

export default function Dashboard() {
  const [data, setData] = useState("");
  const [token, setTokenState] = useState("");
  const [apiCalls, setApiCalls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showTokenEditor, setShowTokenEditor] = useState(false);
  const [editableToken, setEditableToken] = useState("");
  const [tokenTestResult, setTokenTestResult] = useState(null);
  const navigate = useNavigate();

  const addApiCall = (call) => {
    setApiCalls((prev) => [call, ...prev]);
  };

  const handleLogout = () => {
    removeToken();
    navigate("/login");
  };

  const handleTokenEdit = () => {
    setEditableToken(token);
    setShowTokenEditor(true);
    setTokenTestResult(null);
  };

  const handleTokenSave = () => {
    saveToken(editableToken);
    setTokenState(editableToken);
    setShowTokenEditor(false);
    setTokenTestResult(null);
  };

  const handleTokenCancel = () => {
    setEditableToken(token);
    setShowTokenEditor(false);
    setTokenTestResult(null);
  };

  const testModifiedToken = async () => {
    const backendUrl =
      import.meta.env?.VITE_BACKEND_URL || "http://localhost:3000";
    const url = `${backendUrl}/me`;

    const callStart = {
      method: "GET",
      url,
      timestamp: new Date().toLocaleTimeString(),
      requestHeaders: { Authorization: `Bearer ${editableToken}` },
      status: null,
      response: null,
      error: null,
    };

    try {
      const res = await fetch(url, {
        headers: { Authorization: `Bearer ${editableToken}` },
      });

      const responseData = await res.json();

      addApiCall({
        ...callStart,
        status: res.status,
        response: responseData,
      });

      if (res.ok) {
        setTokenTestResult({
          success: true,
          message: "✅ Token is valid! Authentication successful.",
          data: responseData,
        });
      } else {
        setTokenTestResult({
          success: false,
          message: `❌ Token validation failed: ${
            responseData.error || "Invalid token"
          }`,
          status: res.status,
        });
      }
    } catch (error) {
      addApiCall({
        ...callStart,
        status: 0,
        error: error.message,
      });

      setTokenTestResult({
        success: false,
        message: `❌ Request failed: ${error.message}`,
        error: error.message,
      });
    }
  };

  const corruptToken = () => {
    // Add some random characters to corrupt the token
    const corrupted = token + "corrupted123";
    setEditableToken(corrupted);
  };

  const expireToken = () => {
    // Modify the payload to set expiration to past
    try {
      const parts = token.split(".");
      if (parts.length === 3) {
        const payload = JSON.parse(atob(parts[1]));
        payload.exp = Math.floor(Date.now() / 1000) - 3600; // 1 hour ago
        const modifiedPayload = btoa(JSON.stringify(payload));
        const expiredToken = `${parts[0]}.${modifiedPayload}.${parts[2]}`;
        setEditableToken(expiredToken);
      }
    } catch (error) {
      console.error("Error creating expired token:", error);
    }
  };

  const modifyPayload = () => {
    // Change the username in the payload
    try {
      const parts = token.split(".");
      if (parts.length === 3) {
        const payload = JSON.parse(atob(parts[1]));
        payload.username = "hacker";
        const modifiedPayload = btoa(JSON.stringify(payload));
        const modifiedToken = `${parts[0]}.${modifiedPayload}.${parts[2]}`;
        setEditableToken(modifiedToken);
      }
    } catch (error) {
      console.error("Error modifying payload:", error);
    }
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
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">👤 User Information</h2>
            <button
              onClick={() => {
                setLoading(true);
                fetchUserData();
              }}
              className="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600 transition-colors"
            >
              🔄 Refresh
            </button>
          </div>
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

        {/* Token Security Testing */}
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
          <h2 className="text-xl font-semibold mb-4">
            🔒 JWT Security Testing
          </h2>
          <p className="text-gray-600 mb-4">
            Test JWT security by modifying tokens and seeing how the server
            responds
          </p>

          <div className="flex flex-wrap gap-3 mb-4">
            <button
              onClick={handleTokenEdit}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors"
            >
              ✏️ Edit Token
            </button>
            <button
              onClick={corruptToken}
              className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 transition-colors"
            >
              💥 Corrupt Token
            </button>
            <button
              onClick={expireToken}
              className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition-colors"
            >
              ⏰ Expire Token
            </button>
            <button
              onClick={modifyPayload}
              className="bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600 transition-colors"
            >
              🎭 Change User
            </button>
          </div>

          {showTokenEditor && (
            <div className="border-2 border-blue-200 rounded-lg p-4 mb-4">
              <h3 className="font-semibold mb-3">🛠️ Token Editor</h3>
              <textarea
                value={editableToken}
                onChange={(e) => setEditableToken(e.target.value)}
                className="w-full h-32 p-3 border rounded font-mono text-xs resize-none"
                placeholder="Paste or edit your JWT token here..."
              />
              <div className="flex gap-3 mt-3">
                <button
                  onClick={testModifiedToken}
                  className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition-colors"
                >
                  🧪 Test Token
                </button>
                <button
                  onClick={handleTokenSave}
                  className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors"
                >
                  💾 Save & Use
                </button>
                <button
                  onClick={handleTokenCancel}
                  className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition-colors"
                >
                  ❌ Cancel
                </button>
              </div>
            </div>
          )}

          {tokenTestResult && (
            <div
              className={`p-4 rounded-lg ${
                tokenTestResult.success
                  ? "bg-green-50 border border-green-200"
                  : "bg-red-50 border border-red-200"
              }`}
            >
              <p
                className={`font-medium ${
                  tokenTestResult.success ? "text-green-800" : "text-red-800"
                }`}
              >
                {tokenTestResult.message}
              </p>
              {tokenTestResult.status && (
                <p className="text-sm text-gray-600 mt-1">
                  HTTP Status: {tokenTestResult.status}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* JWT Visualizer */}
          <div>
            <JWTVisualizer token={showTokenEditor ? editableToken : token} />
          </div>

          {/* API Call History */}
          <div>
            <APICallVisualizer calls={apiCalls} />
          </div>
        </div>

        {/* Security Testing Explanation */}
        <div className="bg-white p-6 rounded-lg shadow-md mt-6">
          <h2 className="text-xl font-semibold mb-4">
            �️ JtWT Security Demonstration
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl mb-2">✏️</div>
              <h3 className="font-semibold text-blue-800">Edit Token</h3>
              <p className="text-sm text-blue-600 mt-1">
                Manually modify any part of the JWT
              </p>
            </div>
            <div className="p-4 bg-orange-50 rounded-lg">
              <div className="text-2xl mb-2">💥</div>
              <h3 className="font-semibold text-orange-800">Corrupt Token</h3>
              <p className="text-sm text-orange-600 mt-1">
                Add random data to break signature
              </p>
            </div>
            <div className="p-4 bg-red-50 rounded-lg">
              <div className="text-2xl mb-2">⏰</div>
              <h3 className="font-semibold text-red-800">Expire Token</h3>
              <p className="text-sm text-red-600 mt-1">
                Set expiration time to the past
              </p>
            </div>
            <div className="p-4 bg-purple-50 rounded-lg">
              <div className="text-2xl mb-2">🎭</div>
              <h3 className="font-semibold text-purple-800">Change User</h3>
              <p className="text-sm text-purple-600 mt-1">
                Modify payload to impersonate others
              </p>
            </div>
          </div>

          <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <h3 className="font-semibold text-yellow-800 mb-2">
              🔍 What You'll Learn:
            </h3>
            <ul className="text-sm text-yellow-700 space-y-1">
              <li>
                • JWT signatures prevent tampering - any modification
                invalidates the token
              </li>
              <li>• Expired tokens are automatically rejected by the server</li>
              <li>
                • Payload modifications without proper signing fail validation
              </li>
              <li>
                • Server returns 401/403 errors for invalid tokens, redirecting
                to login
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
