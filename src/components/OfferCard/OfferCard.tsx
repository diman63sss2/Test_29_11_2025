import { Offer } from '../../types';
import { formatCurrency, formatDate } from '../../utils/formatters';
import CustomCheckbox from '../CustomCheckbox/CustomCheckbox';
import ArrowBottomIcon from '../../assets/icons/arrow-bottom.svg?url';
import './OfferCard.css';

interface OfferCardProps {
  offer: Offer;
  isSelected: boolean;
  isExpanded: boolean;
  onSelect: () => void;
  onExpand: () => void;
}

const OfferCard = ({ offer, isSelected, isExpanded, onSelect, onExpand }: OfferCardProps) => {
  const statusLabels: Record<string, string> = {
    active: 'Активный',
    stopped: 'Остановлен',
    paused: 'Приостановлен',
  };
  const statusColors: Record<string, string> = {
    active: '#4caf50',
    stopped: '#f44336',
    paused: '#ff9800',
  };

  return (
    <div className="offer-card-mobile" onClick={onExpand}>
      <div className="offer-card-mobile-header">
        <CustomCheckbox
          checked={isSelected}
          onChange={(e) => {
            e.stopPropagation();
            onSelect();
          }}
          onClick={(e) => e.stopPropagation()}
        />
        <div className="offer-card-mobile-title">{offer.name}</div>
        <img 
          src={ArrowBottomIcon} 
          alt="" 
          className={`offer-card-mobile-arrow ${isExpanded ? 'expanded' : ''}`}
        />
      </div>
      {isExpanded && (
        <div className="offer-card-mobile-content">
          <div className="offer-card-mobile-row">
            <span>Площадки:</span>
            <div className="offer-card-mobile-platforms">
              {offer.platforms.map((platform) => (
                <span
                  key={platform.id}
                  className="offer-card-mobile-platform"
                  style={{ backgroundColor: platform.color }}
                >
                  {platform.name.charAt(0)}
                </span>
              ))}
            </div>
          </div>
          <div className="offer-card-mobile-row">
            <span>Дата запуска:</span>
            <span>{formatDate(offer.launchDate)}</span>
          </div>
          <div className="offer-card-mobile-row">
            <span>Баланс:</span>
            <span>{formatCurrency(offer.balance)}</span>
          </div>
          <div className="offer-card-mobile-row">
            <span>Расход:</span>
            <span>{formatCurrency(offer.spent)}</span>
          </div>
          <div className="offer-card-mobile-row">
            <span>Статус:</span>
            <span
              className="offer-card-mobile-status"
              style={{ color: statusColors[offer.status] }}
            >
              {statusLabels[offer.status]}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default OfferCard;

