import { FiPlus, FiMinus, FiArrowLeft, FiClipboard, FiUsers, FiSettings } from 'react-icons/fi';

const QuickActions = ({ userRole }) => {
  const getQuickActions = () => {
    const baseActions = [
      {
        name: 'Receive Stock',
        icon: FiPlus,
        action: 'receive',
        color: 'bg-primary text-white',
        roles: ['STOCK_MANAGER']
      },
      {
        name: 'Issue Stock',
        icon: FiMinus,
        action: 'issue',
        color: 'bg-white text-gray-700 border border-gray-300',
        roles: ['STOCK_MANAGER']
      },
      {
        name: 'Stock Adjustment',
        icon: FiArrowLeft,
        action: 'adjust',
        color: 'bg-white text-gray-700 border border-gray-300',
        roles: ['STOCK_MANAGER']
      },
      {
        name: 'Stock Count',
        icon: FiClipboard,
        action: 'count',
        color: 'bg-white text-gray-700 border border-gray-300',
        roles: ['STOCK_COUNT']
      }
    ];

    // Admin-specific actions
    if (userRole === 'ADMIN') {
      baseActions.push(
        {
          name: 'User Management',
          icon: FiUsers,
          action: 'users',
          color: 'bg-blue-600 text-white',
          roles: ['ADMIN']
        },
        {
          name: 'System Settings',
          icon: FiSettings,
          action: 'settings',
          color: 'bg-purple-600 text-white',
          roles: ['ADMIN']
        }
      );
    }

    return baseActions;
  };

  const handleAction = (action) => {
    console.log(`Performing action: ${action}`);
    // Implement action handlers here
  };

  const quickActions = getQuickActions();

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>

      <div className="space-y-3">
        {quickActions.map((action) => {
          const Icon = action.icon;
          return (
            <button
              key={action.name}
              onClick={() => handleAction(action.action)}
              className={`w-full ${action.color} px-4 py-3 rounded-sm flex items-center justify-between hover:opacity-90 transition-all duration-200 font-medium`}
            >
              <span>{action.name}</span>
              <Icon className="w-5 h-5" />
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default QuickActions; 