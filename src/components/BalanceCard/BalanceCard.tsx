import { Offer } from '../../types';
import { formatCurrency, formatDate } from '../../utils/formatters';
import './BalanceCard.css';

interface BalanceCardProps {
  offer: Offer;
}

const BalanceCard = ({ offer }: BalanceCardProps) => {
  // Моковые данные для детальной информации
  const offerDetails = {
    launchDate: offer.launchDate,
    category: 'E-Commerce',
    object: 'App',
    goal: 'CPA',
    tracker: 'AppsFlyer',
    geo: ['RU', 'UA', 'KZ'],
  };

  return (
    <div className="balance-card">
      <h3 className="balance-card-title">Баланс</h3>
      <div className="balance-card-value">{formatCurrency(offer.balance)}</div>
      <div className="balance-card-details">
        <div className="balance-card-detail-item">
          <span className="balance-card-detail-label">Дата запуска:</span>
          <span className="balance-card-detail-value">
            {formatDate(offerDetails.launchDate)}
          </span>
        </div>
        <div className="balance-card-detail-item">
          <span className="balance-card-detail-label">Направление:</span>
          <span className="balance-card-detail-value">{offerDetails.category}</span>
        </div>
        <div className="balance-card-detail-item">
          <span className="balance-card-detail-label">Объект:</span>
          <span className="balance-card-detail-value">{offerDetails.object}</span>
        </div>
        <div className="balance-card-detail-item">
          <span className="balance-card-detail-label">Цель:</span>
          <span className="balance-card-detail-value">{offerDetails.goal}</span>
        </div>
        <div className="balance-card-detail-item">
          <span className="balance-card-detail-label">Трекер:</span>
          <span className="balance-card-detail-value">{offerDetails.tracker}</span>
        </div>
        <div className="balance-card-detail-item">
          <span className="balance-card-detail-label">Гео:</span>
          <span className="balance-card-detail-value">
            {offerDetails.geo.join(', ')}
          </span>
        </div>
      </div>
    </div>
  );
};

export default BalanceCard;

