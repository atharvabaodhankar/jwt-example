import { useState, useEffect } from 'react';

export default function APICallVisualizer({ calls = [] }) {
  const [expandedCall, setExpandedCall] = useState(null);

  const getStatusColor = (status) => {
    if (status >= 200 && status < 300) return 'text-green-600 bg-green-50';
    if (status >= 400) return 'text-red-600 bg-red-50';
    return 'text-yellow-600 bg-yellow-50';
  };

  const getMethodColor = (method) => {
    switch (method) {
      case 'GET': return 'bg-blue-100 text-blue-800';
      case 'POST': return 'bg-green-100 text-green-800';
      case 'PUT': return 'bg-yellow-100 text-yellow-800';
      case 'DELETE': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white border-2 border-gray-200 p-4 rounded-lg">
      <h3 className="text-lg font-semibold mb-4">🌐 API Call History</h3>
      
      {calls.length === 0 ? (
        <p className="text-gray-500">No API calls made yet</p>
      ) : (
        <div className="space-y-3">
          {calls.map((call, index) => (
            <div key={index} className="border rounded-lg p-3">
              <div 
                className="flex items-center justify-between cursor-pointer"
                onClick={() => setExpandedCall(expandedCall === index ? null : index)}
              >
                <div className="flex items-center space-x-3">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${getMethodColor(call.method)}`}>
                    {call.method}
                  </span>
                  <span className="font-mono text-sm">{call.url}</span>
                  <span className={`px-2 py-1 rounded text-xs ${getStatusColor(call.status)}`}>
                    {call.status}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-xs text-gray-500">{call.timestamp}</span>
                  <span className="text-gray-400">
                    {expandedCall === index ? '▼' : '▶'}
                  </span>
                </div>
              </div>
              
              {expandedCall === index && (
                <div className="mt-3 space-y-3 border-t pt-3">
                  {/* Request Headers */}
                  {call.requestHeaders && (
                    <div>
                      <h5 className="font-semibold text-sm text-blue-600 mb-1">📤 Request Headers</h5>
                      <pre className="bg-blue-50 p-2 rounded text-xs overflow-x-auto">
                        {JSON.stringify(call.requestHeaders, null, 2)}
                      </pre>
                    </div>
                  )}
                  
                  {/* Request Body */}
                  {call.requestBody && (
                    <div>
                      <h5 className="font-semibold text-sm text-green-600 mb-1">📦 Request Body</h5>
                      <pre className="bg-green-50 p-2 rounded text-xs overflow-x-auto">
                        {JSON.stringify(call.requestBody, null, 2)}
                      </pre>
                    </div>
                  )}
                  
                  {/* Response */}
                  {call.response && (
                    <div>
                      <h5 className="font-semibold text-sm text-purple-600 mb-1">📥 Response</h5>
                      <pre className="bg-purple-50 p-2 rounded text-xs overflow-x-auto">
                        {JSON.stringify(call.response, null, 2)}
                      </pre>
                    </div>
                  )}
                  
                  {/* Error */}
                  {call.error && (
                    <div>
                      <h5 className="font-semibold text-sm text-red-600 mb-1">❌ Error</h5>
                      <pre className="bg-red-50 p-2 rounded text-xs overflow-x-auto">
                        {call.error}
                      </pre>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}