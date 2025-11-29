import DashboardHeader from '../DashboardHeader/DashboardHeader';
import Metrics from '../Metrics/Metrics';
import OffersTable from '../OffersTable/OffersTable';
import type { MockData } from '../../types';
import mockDataJson from '../../mock-data.json';
import './Dashboard.css';

const mockData = mockDataJson as MockData;

const Dashboard = () => {
  return (
    <div className="dashboard">
      <DashboardHeader />
      <Metrics metrics={mockData.currentMetrics} />
      <div className="dashboard-content">
        <OffersTable />
      </div>
    </div>
  );
};

export default Dashboard;

