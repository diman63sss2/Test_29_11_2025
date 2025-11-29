import { Offer } from '../../types';
import { formatCurrency, formatDate } from '../../utils/formatters';
import BalanceCard from '../BalanceCard/BalanceCard';
import PlatformsTable from '../PlatformsTable/PlatformsTable';
import CustomCheckbox from '../CustomCheckbox/CustomCheckbox';
import ArrowBottomIcon from '../../assets/icons/arrow-bottom.svg?url';
import './OfferRow.css';

interface OfferRowProps {
  offer: Offer;
  isSelected: boolean;
  isExpanded: boolean;
  onSelect: () => void;
  onExpand: () => void;
}

const OfferRow = ({ offer, isSelected, isExpanded, onExpand, onSelect }: OfferRowProps) => {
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

  const getPlatformInitial = (name: string): string => {
    if (name.includes('Google')) return 'G';
    if (name.includes('VK')) return 'VK';
    if (name.includes('Яндекс')) return 'Я';
    if (name.includes('Telegram')) return 'T';
    if (name.includes('TikTok')) return 'TT';
    if (name.includes('Авито')) return 'A';
    return name.charAt(0);
  };

  return (
    <>
      <tr
        className={`offer-row ${isExpanded ? 'expanded' : ''}`}
        onClick={onExpand}
      >
        <td className="offer-row-name">
        <div className="offer-row-name-container">
            <CustomCheckbox
              checked={isSelected}
              onChange={() => onSelect()}
              onClick={(e) => e.stopPropagation()}
            />
            <span className="offer-row-name-text">{offer.name}</span>
            <img 
              src={ArrowBottomIcon} 
              alt="" 
              className={`offer-row-arrow ${isExpanded ? 'expanded' : ''}`}
            />
          </div>
        </td>
        <td>
          <div className="offer-row-platforms">
            {offer.platforms.map((platform) => (
              <span
                key={platform.id}
                className="offer-row-platform"
                style={{ backgroundColor: platform.color }}
                title={platform.name}
              >
                {getPlatformInitial(platform.name)}
              </span>
            ))}
          </div>
        </td>
        <td>{formatDate(offer.launchDate)}</td>
        <td>{formatCurrency(offer.balance)}</td>
        <td>{formatCurrency(offer.spent)}</td>
        <td>
          <div className="offer-row-status-actions">
            <span
              className="offer-row-status"
              style={{ color: statusColors[offer.status] }}
            >
              {statusLabels[offer.status]}
            </span>
            <span className="offer-row-dots" onClick={(e) => e.stopPropagation()}>⋯</span>
          </div>
        </td>
      </tr>
      {isExpanded && (
        <tr className="offer-row-details">
          <td colSpan={6}>
            <div className="offer-details-content">
              <div className="offer-details-sidebar">
                <BalanceCard offer={offer} />
                <PlatformsTable offer={offer} />
              </div>
            </div>
          </td>
        </tr>
      )}
    </>
  );
};

export default OfferRow;

