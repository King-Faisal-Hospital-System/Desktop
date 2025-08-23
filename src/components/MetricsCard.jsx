const MetricsCard = ({ title, value, icon, trend, trendType, valueColor = "text-gray-900" }) => {
  const getTrendIcon = () => {
    switch (trendType) {
      case 'positive':
        return '↗';
      case 'negative':
        return '↘';
      case 'warning':
        return '⚠';
      default:
        return '~';
    }
  };

  const getTrendColor = () => {
    switch (trendType) {
      case 'positive':
        return 'text-green-600';
      case 'negative':
        return 'text-red-600';
      case 'warning':
        return 'text-orange-600';
      default:
        return 'text-gray-600';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-600 mb-1">{title}</p>
          <p className={`text-3xl font-bold ${valueColor}`}>{value}</p>
          <div className="flex items-center mt-2">
            <span className={`text-sm ${getTrendColor()}`}>
              {getTrendIcon()} {trend}
            </span>
          </div>
        </div>
        <div className="flex-shrink-0">
          {icon}
        </div>
      </div>
    </div>
  );
};

export default MetricsCard; 