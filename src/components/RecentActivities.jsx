import { FiClock, FiTrendingUp, FiTrendingDown, FiAlertTriangle } from 'react-icons/fi';

const RecentActivities = ({ activities }) => {
  const getActivityIcon = (type) => {
    switch (type) {
      case 'received':
        return <FiTrendingUp className="w-5 h-5 text-green-500" />;
      case 'issued':
        return <FiTrendingDown className="w-5 h-5 text-blue-500" />;
      case 'expiring':
        return <FiAlertTriangle className="w-5 h-5 text-orange-500" />;
      default:
        return <FiClock className="w-5 h-5 text-gray-500" />;
    }
  };

  const getActivityColor = (type) => {
    switch (type) {
      case 'received':
        return 'text-green-600';
      case 'issued':
        return 'text-blue-600';
      case 'expiring':
        return 'text-orange-600';
      default:
        return 'text-gray-600';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center space-x-2 mb-4">
        <FiClock className="w-5 h-5 text-gray-600" />
        <h3 className="text-lg font-semibold text-gray-900">Recent Activities</h3>
      </div>

      {activities.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <FiClock className="w-12 h-12 mx-auto mb-3 text-gray-300" />
          <p>No recent activities</p>
        </div>
      ) : (
        <div className="space-y-4">
          {activities.map((activity) => (
            <div key={activity.id} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
              <div className="flex-shrink-0 mt-1">
                {getActivityIcon(activity.type)}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h4 className={`text-sm font-medium ${getActivityColor(activity.type)}`}>
                    {activity.product}
                  </h4>
                  <span className="text-xs text-gray-500">{activity.timestamp}</span>
                </div>

                <p className="text-sm text-gray-600 mb-1">{activity.description}</p>

                <div className="flex items-center space-x-2 text-xs text-gray-500">
                  <span>ID: {activity.productId}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RecentActivities; 