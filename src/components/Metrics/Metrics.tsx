import { CurrentMetrics } from '../../types';
import MetricCard from '../MetricCard/MetricCard';
import FinanceIcon from '../../assets/icons/Finance.svg?url';
import ClickIcon from '../../assets/icons/Click.svg?url';
import CPAIcon from '../../assets/icons/CPA.svg?url';
import OffersIcon from '../../assets/icons/Offers.svg?url';
import './Metrics.css';

interface MetricsProps {
  metrics: CurrentMetrics;
}

const Metrics = ({ metrics }: MetricsProps) => {
  return (
    <div className="metrics">
      <MetricCard
        title="Расходы"
        value={metrics.expenses.value}
        change={metrics.expenses.change}
        changeType={metrics.expenses.changeType}
        icon={FinanceIcon}
        format="currency"
      />
      <MetricCard
        title="Клики"
        value={metrics.clicks.value}
        change={metrics.clicks.change}
        changeType={metrics.clicks.changeType}
        icon={ClickIcon}
        format="number"
      />
      <MetricCard
        title="CPC"
        value={metrics.cpc.value}
        change={metrics.cpc.change}
        changeType={metrics.cpc.changeType}
        icon={CPAIcon}
        format="number"
      />
      <MetricCard
        title="CPA"
        value={metrics.cpa.value}
        change={metrics.cpa.change}
        changeType={metrics.cpa.changeType}
        icon={OffersIcon}
        format="currency"
      />
    </div>
  );
};

export default Metrics;

