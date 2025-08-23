import { useState, useEffect } from 'react';
import { useAuthContext } from '../contexts/AuthContext';
import { FiDownload, FiClock, FiBox, FiAlertTriangle } from 'react-icons/fi';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import MetricsCard from '../components/MetricsCard';
import UrgentActions from '../components/UrgentActions';
import QuickActions from '../components/QuickActions';
import RecentActivities from '../components/RecentActivities';
import TopProducts from '../components/TopProducts';

const Dashboard = () => {
  const { authUser, logout } = useAuthContext();
  const [dashboardData, setDashboardData] = useState({
    totalStock: 1247,
    lowStock: 18,
    expiringSoon: 12,
    urgentActions: [],
    recentActivities: [],
    topProducts: []
  });

  useEffect(() => {
    // Fetch dashboard data based on user role
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      // Mock data - replace with actual API calls
      const mockData = {
        urgentActions: [
          {
            id: 1,
            name: 'Paracetamol 500mg',
            action: 'Reorder Required',
            currentStock: 15,
            productId: 'PAR002',
            priority: 'HIGH',
            icon: 'medication'
          },
          {
            id: 2,
            name: 'Amoxicillin 250mg',
            action: 'Reorder Required',
            currentStock: 8,
            productId: 'PAR003',
            priority: 'HIGH',
            icon: 'medication'
          },
          {
            id: 3,
            name: 'Ibuprofen 400mg',
            action: 'Expires in 5 days',
            currentStock: 45,
            productId: 'PAR006',
            priority: 'HIGH',
            icon: 'medication'
          }
        ],
        recentActivities: [
          {
            id: 1,
            product: 'Paracetamol 500mg',
            description: 'Received 500 Units from PharmaSupply Ltd',
            productId: 'PAR001',
            timestamp: '2 hours ago',
            type: 'received'
          },
          {
            id: 2,
            product: 'Amoxicillin 250mg',
            description: 'Issued 100 units to Ward A',
            productId: 'AMO001',
            timestamp: '4 hours ago',
            type: 'issued'
          },
          {
            id: 3,
            product: 'Ibuprofen 400mg',
            description: '50 units expiring on 2024-02-15',
            productId: 'IBU001',
            timestamp: '6 hours ago',
            type: 'expiring'
          }
        ],
        topProducts: [
          {
            id: 1,
            name: 'Paracetamol 500mg',
            quantity: 1250,
            issued: 450,
            value: '125,000 RWF',
            stockLevel: 80
          },
          {
            id: 2,
            name: 'Amoxicillin 250mg',
            quantity: 800,
            issued: 300,
            value: '80,000 RWF',
            stockLevel: 65
          },
          {
            id: 3,
            name: 'Ibuprofen 400mg',
            quantity: 600,
            issued: 200,
            value: '60,000 RWF',
            stockLevel: 70
          }
        ]
      };

      setDashboardData(prev => ({
        ...prev,
        ...mockData
      }));
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    }
  };

  const handleGenerateReport = () => {
    // Implement report generation logic
    console.log('Generating report...');
  };

  const handleLogout = async () => {
    await logout();
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar
        activePage="dashboard"
        userRole={authUser?.role}
        onLogout={handleLogout}
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header
          user={authUser}
          onSearch={(query) => console.log('Search:', query)}
        />

        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 p-6">
          <div className="max-w-7xl mx-auto">
            {/* Dashboard Header */}
            <div className="flex justify-between items-center mb-6">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
                <p className="text-gray-600">Monitor stock levels</p>
              </div>
              <button
                onClick={handleGenerateReport}
                className="bg-primary text-white px-4 py-2 rounded-sm flex items-center space-x-2 hover:bg-opacity-90 transition-colors"
              >
                <FiDownload className="w-4 h-4" />
                <span>Generate Report</span>
              </button>
            </div>

            {/* Metrics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <MetricsCard
                title="Total Stock Items"
                value={dashboardData.totalStock}
                icon={<FiBox className="w-8 h-8 text-blue-500" />}
                trend="~ this week"
                trendType="neutral"
              />
              <MetricsCard
                title="Low Stock Items"
                value={dashboardData.lowStock}
                icon={<FiAlertTriangle className="w-8 h-8 text-red-500" />}
                trend="~ since yesterday"
                trendType="negative"
                valueColor="text-red-600"
              />
              <MetricsCard
                title="Expiring Soon"
                value={dashboardData.expiringSoon}
                icon={<FiClock className="w-8 h-8 text-orange-500" />}
                trend="Within 60 days"
                trendType="warning"
                valueColor="text-orange-600"
              />
            </div>

            {authUser.role === "STOCK_MANAGER" ? (
              <div className=''>
                {/* Main Content Grid */}
                < div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Left Column - Urgent Actions */}
                  <div className="lg:col-span-2">
                    <UrgentActions actions={dashboardData.urgentActions} />
                  </div>

                  {/* Right Column - Quick Actions */}
                  <div className="lg:col-span-1">
                    <QuickActions userRole={authUser?.role} />
                  </div>
                </div>
              </div>
            ) : (
              <div>
                {/* Bottom Row */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
                  <RecentActivities activities={dashboardData.recentActivities} />
                  <TopProducts products={dashboardData.topProducts} />
                </div>
              </div>
            )}
          </div>
        </main>
      </div >
    </div >
  );
};

export default Dashboard; 