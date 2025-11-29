import { useState, useEffect } from 'react';
import { useAppSelector, useAppDispatch } from '../../store/hooks';
import { setSort, toggleOfferSelection, selectAllOffers, toggleOfferExpansion, fetchOffers } from '../../store/slices/offersSlice';
import type { SortField } from '../../types';
import OfferRow from '../OfferRow/OfferRow';
import OfferCard from '../OfferCard/OfferCard';
import Dropdown from '../Dropdown/Dropdown';
import CustomCheckbox from '../CustomCheckbox/CustomCheckbox';
import Table from '../Table/Table';
import ExportIcon from '../../assets/icons/Export.svg?url';
import SortIcon from '../../assets/icons/SortIcon.svg?url';
import './OffersTable.css';

const OffersTable = () => {
  const dispatch = useAppDispatch();
  const { offers, selectedOffers, sortField, sortDirection, expandedOffer, loading, error } = useAppSelector(
    (state) => state.offers
  );
  const [selectedExport, setSelectedExport] = useState<string>('');

  useEffect(() => {
    dispatch(fetchOffers());
  }, [dispatch]);

  const exportOptions = [
    { value: 'csv', label: 'Экспорт в CSV' },
    { value: 'xlsx', label: 'Экспорт в Excel' },
    { value: 'pdf', label: 'Экспорт в PDF' },
  ];

  const handleSort = (field: SortField) => {
    const newDirection =
      sortField === field && sortDirection === 'asc' ? 'desc' : 'asc';
    dispatch(setSort({ field, direction: newDirection }));
  };

  const handleSelectAll = () => {
    dispatch(selectAllOffers());
  };

  const allSelected = offers.length > 0 && selectedOffers.length === offers.length;

  if (loading) {
    return (
      <div className="offers-table-container">
        <div className="offers-table-header">
          <h2 className="offers-table-title">Офферы</h2>
        </div>
        <div className="offers-table-loading">
          <div className="offers-table-spinner"></div>
          <p>Загрузка данных...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="offers-table-container">
        <div className="offers-table-header">
          <h2 className="offers-table-title">Офферы</h2>
        </div>
        <div className="offers-table-error">
          <p className="offers-table-error-message">{error}</p>
          <button 
            className="offers-table-retry-button"
            onClick={() => dispatch(fetchOffers())}
          >
            Попробовать снова
          </button>
        </div>
      </div>
    );
  }

  const columns = [
    {
      key: 'name',
      sortable: true,
      sortKey: 'name',
      className: 'offers-table-name-col',
      minWidth: '250px',
      renderHeader: () => (
        <div className="offers-table-name-col-container">
          <CustomCheckbox
            checked={allSelected}
            onChange={handleSelectAll}
            onClick={(e) => e.stopPropagation()}
            className='offers-table-name-col-checkbox'
          />
          <span>Название офера</span>
          <img 
            src={SortIcon} 
            alt="" 
            className="offers-table-sort-icon"
          />
        </div>
      ),
      onClick: () => handleSort('name'),
    },
    {
      key: 'platforms',
      label: 'Площадки',
      minWidth: '150px',
    },
    {
      key: 'launchDate',
      label: 'Дата запуска',
      sortable: true,
      sortKey: 'launchDate',
      renderHeader: () => (
        <>
          Дата запуска
          <img 
            src={SortIcon} 
            alt="" 
            className="offers-table-sort-icon"
          />
        </>
      ),
      onClick: () => handleSort('launchDate'),
    },
    {
      key: 'balance',
      label: 'Баланс',
      sortable: true,
      sortKey: 'balance',
      renderHeader: () => (
        <>
          Баланс
          <img 
            src={SortIcon} 
            alt="" 
            className="offers-table-sort-icon"
          />
        </>
      ),
      onClick: () => handleSort('balance'),
    },
    {
      key: 'spent',
      label: 'Расход',
      sortable: true,
      sortKey: 'spent',
      renderHeader: () => (
        <>
          Расход
          <img 
            src={SortIcon} 
            alt="" 
            className="offers-table-sort-icon"
          />
        </>
      ),
      onClick: () => handleSort('spent'),
    },
    {
      key: 'status',
      label: 'Статус',
      sortable: true,
      sortKey: 'status',
      renderHeader: () => (
        <>
          Статус
          <img 
            src={SortIcon} 
            alt="" 
            className="offers-table-sort-icon"
          />
        </>
      ),
      onClick: () => handleSort('status'),
    },
  ];

  return (
    <div className="offers-table-container">
      <div className="offers-table-header">
        <h2 className="offers-table-title">Офферы</h2>
        <Dropdown
          icon={ExportIcon}
          label="Экспорт"
          options={exportOptions}
          value={selectedExport}
          onSelect={setSelectedExport}
        />
      </div>
      <Table
        className="offers-table"
        wrapperClassName="offers-table-wrapper"
        columns={columns}
        sortField={sortField || undefined}
        sortDirection={sortDirection}
        headerStyle={{
          background: '#f5f5f5',
        }}
        headerCellStyle={{
          padding: '30px 26px',
          fontSize: '18px',
          fontWeight: 400,
          color: '#A8A8C5',
        }}
        bodyCellStyle={{
          padding: '24px 26px',
          fontSize: '14px',
          color: '#333',
        }}
        rowStyle={{
          hoverBackgroundColor: '#f5f5f5',
        }}
      >
        <tbody>
          {offers.length === 0 ? (
            <tr>
              <td colSpan={6} className="offers-table-empty">
                <p>Нет офферов для отображения</p>
              </td>
            </tr>
          ) : (
            offers.map((offer) => (
              <OfferRow
                key={offer.id}
                offer={offer}
                isSelected={selectedOffers.includes(offer.id)}
                isExpanded={expandedOffer === offer.id}
                onSelect={() => dispatch(toggleOfferSelection(offer.id))}
                onExpand={() => dispatch(toggleOfferExpansion(offer.id))}
              />
            ))
          )}
        </tbody>
      </Table>
      <div className="offers-cards-mobile">
        {offers.length === 0 ? (
          <div className="offers-table-empty-mobile">
            <p>Нет офферов для отображения</p>
          </div>
        ) : (
          offers.map((offer) => (
            <OfferCard
              key={offer.id}
              offer={offer}
              isSelected={selectedOffers.includes(offer.id)}
              isExpanded={expandedOffer === offer.id}
              onSelect={() => dispatch(toggleOfferSelection(offer.id))}
              onExpand={() => dispatch(toggleOfferExpansion(offer.id))}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default OffersTable;

