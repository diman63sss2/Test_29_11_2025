import { useState } from 'react';
import { useAppSelector, useAppDispatch } from '../../store/hooks';
import { setFilter } from '../../store/slices/offersSlice';
import Dropdown from '../Dropdown/Dropdown';
import CalendarIcon from '../../assets/icons/Calendar.svg?url';
import OffersIcon from '../../assets/icons/Offers.svg?url';
import FinanceIcon from '../../assets/icons/Finance.svg?url';
import SocialMediaIcon from '../../assets/icons/SocialMedia.svg?url';
import ExportIcon from '../../assets/icons/Export.svg?url';
import BackIcon from '../../assets/icons/back-icon.svg?url';
import './DashboardHeader.css';

const DashboardHeader = () => {
  const dispatch = useAppDispatch();
  const { filters } = useAppSelector((state) => state.offers);
  const [selectedCurrency, setSelectedCurrency] = useState<string>('USD');

  const dateOptions = [
    { value: 'today', label: 'Сегодня' },
    { value: 'week', label: 'Эта неделя' },
    { value: 'month', label: 'Этот месяц' },
    { value: 'quarter', label: 'Этот квартал' },
    { value: 'year', label: 'Этот год' },
    { value: 'custom', label: 'Выбрать период' },
  ];

  const offerOptions = [
    { value: 'all', label: 'Все офферы' },
    { value: 'active', label: 'Активные' },
    { value: 'stopped', label: 'Остановленные' },
    { value: 'paused', label: 'Приостановленные' },
  ];

  const currencyOptions = [
    { value: 'USD', label: 'USD' },
    { value: 'EUR', label: 'EUR' },
    { value: 'RUB', label: 'RUB' },
  ];

  const platformOptions = [
    { value: 'all', label: 'Все площадки' },
    { value: 'google', label: 'Google Ads' },
    { value: 'yandex', label: 'Яндекс.Директ' },
    { value: 'vk', label: 'VK Реклама' },
    { value: 'telegram', label: 'Telegram Ads' },
    { value: 'tiktok', label: 'TikTok Ads' },
    { value: 'avito', label: 'Авито' },
  ];

  const exportOptions = [
    { value: 'csv', label: 'Экспорт в CSV' },
    { value: 'xlsx', label: 'Экспорт в Excel' },
    { value: 'pdf', label: 'Экспорт в PDF' },
  ];

  const [selectedExport, setSelectedExport] = useState<string>('');

  return (
    <header className="header">
      <h1 className="header-title">
        <div className='header-back-icon-container'>
          <img src={BackIcon} alt="back" className="header-back-icon" />
        </div>
        Офферы
      </h1>
      <div className="header-filters">
        <div className="header-filters-group">
          <Dropdown
            icon={CalendarIcon}
            label={filters.date ? dateOptions.find(opt => opt.value === filters.date)?.label || 'Выберите дату' : 'Выберите дату'}
            options={dateOptions}
            value={filters.date}
            onSelect={(value) => dispatch(setFilter({ type: 'date', value }))}
          />
          <Dropdown
            icon={OffersIcon}
            label={offerOptions.find(opt => opt.value === filters.status)?.label || 'Все офферы'}
            options={offerOptions}
            value={filters.status}
            onSelect={(value) => dispatch(setFilter({ type: 'status', value }))}
          />
          <Dropdown
            icon={FinanceIcon}
            label="USD"
            options={currencyOptions}
            value={selectedCurrency}
            onSelect={setSelectedCurrency}
          />
          <Dropdown
            icon={SocialMediaIcon}
            label={platformOptions.find(opt => opt.value === filters.platform)?.label || 'Все площадки'}
            options={platformOptions}
            value={filters.platform}
            onSelect={(value) => dispatch(setFilter({ type: 'platform', value }))}
          />
        </div>
        <Dropdown
          icon={ExportIcon}
          label="Экспорт"
          options={exportOptions}
          value={selectedExport}
          onSelect={setSelectedExport}
        />
      </div>
    </header>
  );
};

export default DashboardHeader;

