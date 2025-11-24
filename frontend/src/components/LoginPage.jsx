// import React, { useState } from 'react';
// import api from '../services/api';

// const LoginPage = ({ onLogin }) => {
//   const [email, setEmail] = useState('customer@cafe.com');
//   const [password, setPassword] = useState('password');
//   const [role, setRole] = useState('CUSTOMER');
//   const [error, setError] = useState(null);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError(null);
//     try {
//       const res = await api.post('/auth/login', { email, password, role });
//       const data = { ...res.data, role: res.data.role || role };
//       onLogin(data);
//     } catch (err) {
//       setError(err.response?.data?.message || 'Login failed');
//     }
//   };

//   return (
//     <div style={{ maxWidth: 400, margin: '0 auto' }}>
//       <h2>Login</h2>
//       <form onSubmit={handleSubmit}>
//         <div>
//           <label>Role: </label>
//           <select value={role} onChange={(e) => setRole(e.target.value)}>
//             <option value="CUSTOMER">Customer</option>
//             <option value="ADMIN">Admin</option>
//           </select>
//         </div>
//         <div>
//           <label>Email:</label>
//           <input value={email} onChange={(e) => setEmail(e.target.value)} required />
//         </div>
//         <div>
//           <label>Password:</label>
//           <input type="password" value={password}
//                  onChange={(e) => setPassword(e.target.value)} required />
//         </div>
//         {error && <p style={{ color: 'red' }}>{error}</p>}
//         <button type="submit">Login</button>
//       </form>
//       <p>Admin demo user: admin@cafe.com / admin123</p>
//     </div>
//   );
// };

// export default LoginPage;




// components/LoginPage.jsx
import React, { useState } from 'react';
import api from '../services/api';
import { Coffee } from 'lucide-react';

const LoginPage = ({ onLogin }) => {
  const [email, setEmail] = useState('customer@cafe.com');
  const [password, setPassword] = useState('password');
  const [role, setRole] = useState('CUSTOMER');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await api.post('/auth/login', { email, password, role });
      const data = { ...res.data, role: res.data.role || role };
      onLogin(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-amber-50 to-orange-100 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Coffee className="w-16 h-16 text-amber-600 mx-auto mb-4" />
          <h1 className="text-4xl font-bold text-gray-amber-900">Welcome Back</h1>
          <p className="text-gray-600 mt-2">Login to continue to Café Bliss</p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Login as</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              >
                <option value="CUSTOMER">Customer</option>
                <option value="ADMIN">Admin</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                required
              />
            </div>

            {error && (
              <p className="text-red-600 text-sm text-center bg-red-50 py-2 rounded-lg">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary py-3 text-lg font-semibold disabled:opacity-70"
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-gray-600">
            <p>Demo Accounts:</p>
            <p className="font-mono text-xs">Admin: admin@cafe.com / admin123</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;