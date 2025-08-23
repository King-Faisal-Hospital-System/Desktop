import { FiHome, FiBox, FiFileText, FiTruck, FiDollarSign, FiCreditCard, FiSettings, FiHeadphones, FiLogOut, FiStar } from 'react-icons/fi';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = ({ activePage, userRole, onLogout }) => {
  const location = useLocation();

  // Navigation items based on user role
  const getNavigationItems = () => {
    const baseItems = [
      { name: 'Dashboard', icon: FiHome, path: '/dashboard', roles: ['admin', 'stock_manager'] },
      { name: 'Inventory', icon: FiBox, path: '/inventory', roles: ['admin', 'stock_manager'] },
      { name: 'Reports', icon: FiFileText, path: '/reports', roles: ['admin', 'stock_manager'] },
    ];

    // Admin-specific items
    if (userRole === 'admin') {
      baseItems.push(
        { name: 'Suppliers', icon: FiTruck, path: '/suppliers', roles: ['admin'] },
        { name: 'Invoices', icon: FiDollarSign, path: '/invoices', roles: ['admin'] },
        { name: 'Payments', icon: FiCreditCard, path: '/payments', roles: ['admin'] }
      );
    }

    return baseItems;
  };

  const navigationItems = getNavigationItems();

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <div className="w-64 bg-white shadow-lg flex flex-col">
      {/* Logo and Hospital Name */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
            <FiStar className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-sm font-bold text-gray-900">KING FAISAL</h1>
            <h2 className="text-xs text-gray-600">HOSPITAL RWANDA</h2>
          </div>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 px-4 py-6">
        <ul className="space-y-2">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.name}>
                <Link
                  to={item.path}
                  className={`flex items-center space-x-3 px-3 py-2 rounded-sm text-sm font-medium transition-colors ${isActive(item.path)
                      ? 'bg-gray-800 text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                    }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Bottom Navigation */}
      <div className="px-4 py-6 border-t border-gray-200">
        <ul className="space-y-2">
          <li>
            <Link
              to="/settings"
              className="flex items-center space-x-3 px-3 py-2 rounded-sm text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors"
            >
              <FiSettings className="w-5 h-5" />
              <span>Settings</span>
            </Link>
          </li>
          <li>
            <Link
              to="/support"
              className="flex items-center space-x-3 px-3 py-2 rounded-sm text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors"
            >
              <FiHeadphones className="w-5 h-5" />
              <span>Support</span>
            </Link>
          </li>
          <li>
            <button
              onClick={onLogout}
              className="w-full flex items-center space-x-3 px-3 py-2 rounded-sm text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors"
            >
              <FiLogOut className="w-5 h-5" />
              <span>Logout</span>
            </button>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Sidebar; 