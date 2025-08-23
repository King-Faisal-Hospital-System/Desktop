import { FiEye, FiAlertTriangle } from 'react-icons/fi';

const UrgentActions = ({ actions }) => {
  const getActionIcon = (action) => {
    if (action.action.includes('Reorder')) {
      return <FiAlertTriangle className="w-5 h-5 text-orange-500" />;
    }
    if (action.action.includes('Expires')) {
      return <FiAlertTriangle className="w-5 h-5 text-red-500" />;
    }
    return <FiAlertTriangle className="w-5 h-5 text-yellow-500" />;
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'HIGH':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'MEDIUM':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'LOW':
        return 'bg-green-100 text-green-800 border-green-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Urgent Actions Required</h3>

      {actions.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <FiAlertTriangle className="w-12 h-12 mx-auto mb-3 text-gray-300" />
          <p>No urgent actions required</p>
        </div>
      ) : (
        <div className="space-y-4">
          {actions.map((action) => (
            <div key={action.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <div className="flex items-center space-x-4">
                <div className="flex-shrink-0">
                  {getActionIcon(action)}
                </div>

                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-1">
                    <h4 className="font-medium text-gray-900">{action.name}</h4>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getPriorityColor(action.priority)}`}>
                      {action.priority}
                    </span>
                  </div>

                  <p className="text-sm text-gray-600 mb-1">{action.action}</p>

                  <div className="flex items-center space-x-4 text-xs text-gray-500">
                    <span>Current: {action.currentStock}</span>
                    <span>ID: {action.productId}</span>
                  </div>
                </div>
              </div>

              <button className="bg-primary text-white px-4 py-2 rounded-sm flex items-center space-x-2 hover:bg-opacity-90 transition-colors">
                <FiEye className="w-4 h-4" />
                <span>Action</span>
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default UrgentActions; 