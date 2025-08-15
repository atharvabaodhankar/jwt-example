import { decodeJWT, isTokenExpired } from '../utils/jwtDecoder';

export default function JWTVisualizer({ token }) {
  if (!token) {
    return (
      <div className="bg-gray-100 p-4 rounded-lg">
        <h3 className="text-lg font-semibold mb-2">🔐 JWT Token</h3>
        <p className="text-gray-500">No token available</p>
      </div>
    );
  }

  const decoded = decodeJWT(token);
  const expired = isTokenExpired(token);

  if (!decoded) {
    return (
      <div className="bg-red-100 p-4 rounded-lg">
        <h3 className="text-lg font-semibold mb-2">❌ Invalid JWT Token</h3>
        <p className="text-red-600">Failed to decode token</p>
      </div>
    );
  }

  const formatTimestamp = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleString();
  };

  return (
    <div className="bg-white border-2 border-blue-200 p-4 rounded-lg">
      <h3 className="text-lg font-semibold mb-4 flex items-center">
        🔐 JWT Token Structure
        {expired && <span className="ml-2 text-red-500 text-sm">(EXPIRED)</span>}
      </h3>
      
      {/* Token Status */}
      <div className="mb-4 p-2 rounded" style={{backgroundColor: expired ? '#fee2e2' : '#dcfce7'}}>
        <p className="text-sm font-medium">
          Status: <span className={expired ? 'text-red-600' : 'text-green-600'}>
            {expired ? 'Expired' : 'Valid'}
          </span>
        </p>
      </div>

      {/* Header */}
      <div className="mb-4">
        <h4 className="font-semibold text-blue-600 mb-2">📋 Header</h4>
        <div className="bg-blue-50 p-3 rounded text-sm">
          <p className="font-mono text-xs text-gray-500 mb-2">Base64: {decoded.raw.header}</p>
          <pre className="text-blue-800">{JSON.stringify(decoded.header, null, 2)}</pre>
        </div>
      </div>

      {/* Payload */}
      <div className="mb-4">
        <h4 className="font-semibold text-green-600 mb-2">📦 Payload</h4>
        <div className="bg-green-50 p-3 rounded text-sm">
          <p className="font-mono text-xs text-gray-500 mb-2">Base64: {decoded.raw.payload}</p>
          <pre className="text-green-800">
            {JSON.stringify({
              ...decoded.payload,
              iat: `${decoded.payload.iat} (${formatTimestamp(decoded.payload.iat)})`,
              exp: `${decoded.payload.exp} (${formatTimestamp(decoded.payload.exp)})`
            }, null, 2)}
          </pre>
        </div>
      </div>

      {/* Signature */}
      <div className="mb-4">
        <h4 className="font-semibold text-purple-600 mb-2">✍️ Signature</h4>
        <div className="bg-purple-50 p-3 rounded text-sm">
          <p className="font-mono text-purple-800 break-all">{decoded.signature}</p>
          <p className="text-xs text-gray-600 mt-2">
            This signature verifies the token hasn't been tampered with
          </p>
        </div>
      </div>

      {/* Full Token */}
      <div>
        <h4 className="font-semibold text-gray-600 mb-2">🔗 Complete Token</h4>
        <div className="bg-gray-50 p-3 rounded text-xs">
          <div className="font-mono break-all">
            <span className="text-blue-600">{decoded.raw.header}</span>
            <span className="text-gray-400">.</span>
            <span className="text-green-600">{decoded.raw.payload}</span>
            <span className="text-gray-400">.</span>
            <span className="text-purple-600">{decoded.signature}</span>
          </div>
        </div>
      </div>
    </div>
  );
}