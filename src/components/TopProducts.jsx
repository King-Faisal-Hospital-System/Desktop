import { FiStar } from 'react-icons/fi';

const TopProducts = ({ products }) => {
  const getStockLevelColor = (level) => {
    if (level >= 80) return 'bg-green-500';
    if (level >= 60) return 'bg-yellow-500';
    if (level >= 40) return 'bg-orange-500';
    return 'bg-red-500';
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center space-x-2 mb-4">
        <FiStar className="w-5 h-5 text-gray-600" />
        <h3 className="text-lg font-semibold text-gray-900">Top Products</h3>
      </div>

      {products.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <FiStar className="w-12 h-12 mx-auto mb-3 text-gray-300" />
          <p>No products available</p>
        </div>
      ) : (
        <div className="space-y-4">
          {products.map((product) => (
            <div key={product.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-gray-900">{product.name}</h4>
                <span className="text-sm font-semibold text-gray-600">
                  {product.quantity}
                </span>
              </div>

              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-gray-600">Issued: {product.issued}</span>
                <span className="text-sm font-semibold text-primary">{product.value}</span>
              </div>

              {/* Stock Level Progress Bar */}
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className={`h-2 rounded-full ${getStockLevelColor(product.stockLevel)}`}
                  style={{ width: `${product.stockLevel}%` }}
                ></div>
              </div>

              <div className="flex items-center justify-between mt-2">
                <span className="text-xs text-gray-500">Stock Level</span>
                <span className="text-xs font-medium text-gray-700">{product.stockLevel}%</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TopProducts; 