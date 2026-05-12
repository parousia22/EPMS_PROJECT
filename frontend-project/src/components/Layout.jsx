import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { logoutUser } from '../api/authApi';

const navLinks = [
  { to: '/department', label: 'department' },
  { to: '/employee', label: 'employee' },
  { to: '/salary', label: 'salary' },
  { to: '/reports', label: 'reports' },
];

function Layout({ user, setUser }) {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logoutUser();
    } catch (_) {}
    setUser(null);
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* navbar */}
      <nav className="bg-green-700 text-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <span className="font-bold text-lg tracking-wide">
            smartpark – epms
          </span>
          <div className="flex flex-wrap items-center gap-1">
            {navLinks.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `px-3 py-1.5 rounded text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-white text-green-700'
                      : 'hover:bg-green-600 text-white'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
            <span className="text-green-200 text-xs ml-2 hidden sm:inline">
              {user.username}
            </span>
            <button
              onClick={handleLogout}
              className="ml-2 px-3 py-1.5 rounded text-sm font-medium bg-red-500 hover:bg-red-600 transition-colors"
            >
              logout
            </button>
          </div>
        </div>
      </nav>

      {/* main content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6">
        <Outlet />
      </main>

      <footer className="text-center text-xs text-gray-400 py-3">
        epms © smartpark rubavu 2025
      </footer>
    </div>
  );
}

export default Layout;
