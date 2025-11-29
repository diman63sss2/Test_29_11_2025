import { formatCurrency, formatNumber } from '../../utils/formatters';
import TrendUpIcon from '../../assets/icons/trend-up-01.svg?url';
import TrendDownIcon from '../../assets/icons/trend-down-01.svg?url';
import './MetricCard.css';

interface MetricCardProps {
  title: string;
  value: number;
  change: number;
  changeType: 'increase' | 'decrease';
  icon: string;
  format: 'currency' | 'number';
}

const MetricCard = ({ title, value, change, changeType, icon, format }: MetricCardProps) => {
  const formattedValue = format === 'currency' ? formatCurrency(value) : formatNumber(value);
  const isIncrease = changeType === 'increase';
  const changeSign = isIncrease ? '+' : '-';

  return (
    <div className="metric-card">
      <div className="metric-card-header">
        <div className="metric-card-content">
          <div className="metric-card-title">{title}</div>  
        </div>
        <div className="metric-card-icon">
          <img src={icon} alt="" className="metric-card-icon-img" />
        </div>
      </div>
      <div className="metric-card-footer">
        <div className="metric-card-value">{formattedValue}</div>
        <div className={`metric-card-change ${isIncrease ? 'increase' : 'decrease'}`}>
          <img 
            src={isIncrease ? TrendUpIcon : TrendDownIcon} 
            alt="" 
            className="metric-card-arrow" 
          />
          {changeSign}
          {change}%
        </div>
      </div>
    </div>
  );
};

export default MetricCard;

