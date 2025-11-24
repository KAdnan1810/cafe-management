// import React, { useState } from 'react';
// import { Routes, Route, Link, useNavigate } from 'react-router-dom';
// import LoginPage from './components/LoginPage';
// import RegisterPage from './components/RegisterPage';
// import FoodList from './components/FoodList';
// import CartPage from './components/CartPage';
// import OrdersPage from './components/OrdersPage';
// import AdminFoodPage from './components/AdminFoodPage';

// const App = () => {
//   const [user, setUser] = useState(() => {
//     const stored = localStorage.getItem('cafeUser');
//     return stored ? JSON.parse(stored) : null;
//   });
//   const navigate = useNavigate();

//   const handleLogin = (data) => {
//     setUser(data);
//     localStorage.setItem('cafeUser', JSON.stringify(data));
//     if (data.role === 'ADMIN') {
//       navigate('/admin/foods');
//     } else {
//       navigate('/foods');
//     }
//   };

//   const handleLogout = () => {
//     setUser(null);
//     localStorage.removeItem('cafeUser');
//     navigate('/login');
//   };

//   return (
//     <div>
//       <nav style={{ padding: '10px', backgroundColor: '#333', color: '#fff' }}>
//         <span style={{ marginRight: '15px' }}>Cafe Management</span>
//         {user && user.role === 'CUSTOMER' && (
//           <>
//             <Link to="/foods" style={{ color: '#fff', marginRight: '10px' }}>Menu</Link>
//             <Link to="/cart" style={{ color: '#fff', marginRight: '10px' }}>Cart</Link>
//             <Link to="/orders" style={{ color: '#fff', marginRight: '10px' }}>Orders</Link>
//           </>
//         )}
//         {user && user.role === 'ADMIN' && (
//           <Link to="/admin/foods" style={{ color: '#fff', marginRight: '10px' }}>Manage Foods</Link>
//         )}
//         {!user && (
//           <>
//             <Link to="/login" style={{ color: '#fff', marginRight: '10px' }}>Login</Link>
//             <Link to="/register" style={{ color: '#fff', marginRight: '10px' }}>Register</Link>
//           </>
//         )}
//         {user && (
//           <button onClick={handleLogout} style={{ marginLeft: '20px' }}>
//             Logout
//           </button>
//         )}
//       </nav>

//       <div style={{ padding: '20px' }}>
//         <Routes>
//           <Route path="/" element={<LoginPage onLogin={handleLogin} />} />
//           <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
//           <Route path="/register" element={<RegisterPage />} />
//           <Route path="/foods" element={<FoodList user={user} />} />
//           <Route path="/cart" element={<CartPage user={user} />} />
//           <Route path="/orders" element={<OrdersPage user={user} />} />
//           <Route path="/admin/foods" element={<AdminFoodPage user={user} />} />
//         </Routes>
//       </div>
//     </div>
//   );
// };

// export default App;





import React, { useState } from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import { Menu, X, ShoppingCart, Package, LogOut, User } from 'lucide-react';

import LoginPage from './components/LoginPage';
import RegisterPage from './components/RegisterPage';
import FoodList from './components/FoodList';
import CartPage from './components/CartPage';
import OrdersPage from './components/OrdersPage';
import AdminFoodPage from './components/AdminFoodPage';
import Profile from './components/Profile';

const App = () => {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('cafeUser');
    return stored ? JSON.parse(stored) : null;
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (data) => {
    setUser(data);
    localStorage.setItem('cafeUser', JSON.stringify(data));
    if (data.role === 'ADMIN') {
      navigate('/admin/foods');
    } else {
      navigate('/foods');
    }
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('cafeUser');
    navigate('/login');
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">

      {/* Navbar */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">

            <Link to="/" className="text-2xl font-bold text-amber-600">
              Café Bliss
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              {user?.role === 'CUSTOMER' && (
                <>
                  <Link to="/foods" className="text-gray-700 hover:text-amber-600 transition">Menu</Link>

                  <Link to="/cart" className="text-gray-700 hover:text-amber-600 transition flex items-center gap-1">
                    <ShoppingCart size={18} /> Cart
                  </Link>

                  <Link to="/orders" className="text-gray-700 hover:text-amber-600 transition flex items-center gap-1">
                    <Package size={18} /> Orders
                  </Link>
                </>
              )}

              {user?.role === 'ADMIN' && (
                <Link to="/admin/foods" className="text-gray-700 hover:text-amber-600 transition">
                  Manage Foods
                </Link>
              )}

              {!user && (
                <>
                  <Link to="/login" className="text-gray-700 hover:text-amber-600 transition">Login</Link>
                  <Link to="/register" className="btn-primary text-sm">Register</Link>
                </>
              )}

              {user && (
                <div className="flex items-center gap-4">

                  {/* Profile Link */}
                  <Link
                    to="/profile"
                    className="text-sm text-gray-700 flex items-center gap-2 hover:text-amber-600 transition"
                  >
                    <User size={16} /> {user.name || user.email}
                  </Link>

                  {/* Logout */}
                  <button
                    onClick={handleLogout}
                    className="text-red-600 hover:text-red-700 flex items-center gap-1 text-sm"
                  >
                    <LogOut size={16} /> Logout
                  </button>
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-gray-700"
            >
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-4 pt-2 pb-4 space-y-3">

              {user?.role === 'CUSTOMER' && (
                <>
                  <Link to="/foods" onClick={() => setMobileMenuOpen(false)} className="block py-2">Menu</Link>
                  <Link to="/cart" onClick={() => setMobileMenuOpen(false)} className="block py-2">Cart</Link>
                  <Link to="/orders" onClick={() => setMobileMenuOpen(false)} className="block py-2">Orders</Link>

                  {/* Mobile Profile Link */}
                  <Link
                    to="/profile"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-2 items-center gap-2"
                  >
                    <User size={16} /> Profile
                  </Link>
                </>
              )}

              {user?.role === 'ADMIN' && (
                <Link to="/admin/foods" onClick={() => setMobileMenuOpen(false)} className="block py-2">
                  Manage Foods
                </Link>
              )}

              {!user && (
                <>
                  <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="block py-2">Login</Link>
                  <Link to="/register" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-amber-600">
                    Register
                  </Link>
                </>
              )}

              {user && (
                <>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left py-2 text-red-600"
                  >
                    Logout
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Routes>
          <Route path="/" element={<LoginPage onLogin={handleLogin} />} />
          <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
          <Route path="/register" element={<Page><RegisterPage /></Page>} />
          <Route path="/foods" element={<Page><FoodList user={user} /></Page>} />
          <Route path="/cart" element={<Page><CartPage user={user} /></Page>} />
          <Route path="/orders" element={<Page><OrdersPage user={user} /></Page>} />
          <Route path="/admin/foods" element={<Page><AdminFoodPage user={user} /></Page>} />

          {/* Profile Page */}
          <Route path="/profile" element={<Profile user={user} setUser={setUser} />} />
        </Routes>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-10 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-4">Café Bliss</h3>
          <p className="text-gray-400 mb-6">Freshly brewed happiness, delivered to your table.</p>

          <div className="flex justify-center gap-8 text-sm text-gray-400">
            <a href="#" className="hover:text-amber-400 transition">About Us</a>
            <a href="#" className="hover:text-amber-400 transition">Contact</a>
            <a href="#" className="hover:text-amber-400 transition">Privacy Policy</a>
          </div>

          <p className="mt-8 text-gray-500 text-sm">© 2025 Café Bliss. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

// Wrapper for page padding
const Page = ({ children }) => <div className="min-h-screen">{children}</div>;

export default App;
