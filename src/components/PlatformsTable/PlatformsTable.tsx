import { useState, useMemo } from 'react';
import { Offer } from '../../types';
import { formatCurrency } from '../../utils/formatters';
import Table from '../Table/Table';
import CustomCheckbox from '../CustomCheckbox/CustomCheckbox';
import SortIcon from '../../assets/icons/SortIcon.svg?url';
import './PlatformsTable.css';

interface PlatformsTableProps {
  offer: Offer;
}

type SortField = 'platform' | 'balance' | 'accounts' | 'avgCpc' | 'avgCpa';
type SortDirection = 'asc' | 'desc';

const PlatformsTable = ({ offer }: PlatformsTableProps) => {
  const [selectedPlatforms, setSelectedPlatforms] = useState<Set<string>>(new Set());
  const [sortField, setSortField] = useState<SortField | null>(null);
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');


  // Моковые данные для статистики по площадкам(не понял как высчитвать, временно так :( ) (использовал хэш функции для генерации случайных чисел)
  const platformStats = useMemo(() => {
    const getHash = (str: string): number => {
      let hash = 0;
      for (let i = 0; i < str.length; i++) {
        hash = ((hash << 5) - hash) + str.charCodeAt(i);
        hash = hash & hash;
      }
      return Math.abs(hash);
    };

    return offer.platforms.map((platform) => {
      const hash = getHash(offer.id + platform.id);
      const normalized = hash % 1000 / 1000;
      
      return {
        platform,
        balance: offer.balance / offer.platforms.length,
        accounts: Math.floor(normalized * 10) + 5,
        avgCpc: parseFloat(((normalized * 0.5) + 0.1).toFixed(2)),
        avgCpa: parseFloat(((normalized * 5) + 2).toFixed(2)),
      };
    });
  }, [offer.id, offer.platforms, offer.balance]);

  const sortedPlatformStats = useMemo(() => {
    if (!sortField) return platformStats;

    const sorted = [...platformStats];
    sorted.sort((a, b) => {
      let aValue: string | number;
      let bValue: string | number;

      switch (sortField) {
        case 'platform':
          aValue = a.platform.name.toLowerCase();
          bValue = b.platform.name.toLowerCase();
          break;
        case 'balance':
          aValue = a.balance;
          bValue = b.balance;
          break;
        case 'accounts':
          aValue = a.accounts;
          bValue = b.accounts;
          break;
        case 'avgCpc':
          aValue = a.avgCpc;
          bValue = b.avgCpc;
          break;
        case 'avgCpa':
          aValue = a.avgCpa;
          bValue = b.avgCpa;
          break;
        default:
          return 0;
      }

      if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });

    return sorted;
  }, [platformStats, sortField, sortDirection]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const handleSelectPlatform = (platformId: string) => {
    setSelectedPlatforms((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(platformId)) {
        newSet.delete(platformId);
      } else {
        newSet.add(platformId);
      }
      return newSet;
    });
  };

  const handleSelectAll = () => {
    if (selectedPlatforms.size === sortedPlatformStats.length) {
      setSelectedPlatforms(new Set());
    } else {
      setSelectedPlatforms(new Set(sortedPlatformStats.map((stat) => stat.platform.id)));
    }
  };

  const allSelected = sortedPlatformStats.length > 0 && selectedPlatforms.size === sortedPlatformStats.length;

  const getPlatformInitial = (name: string): string => {
    if (name.includes('Google')) return 'G';
    if (name.includes('VK')) return 'VK';
    if (name.includes('Яндекс')) return 'Я';
    if (name.includes('Telegram')) return 'T';
    if (name.includes('TikTok')) return 'TT';
    if (name.includes('Авито')) return 'A';
    return name.charAt(0);
  };

  const columns = [
    {
      key: 'platform',
      label: 'Площадки',
      sortable: true,
      sortKey: 'platform',
      renderHeader: () => (
        <div className="platforms-table-header-container">
          <CustomCheckbox
            checked={allSelected}
            onChange={() => handleSelectAll()}
            onClick={(e) => e.stopPropagation()}
          />
          <span>Площадки</span>
          <img 
            src={SortIcon} 
            alt="" 
            className="platforms-table-sort-icon"
          />
        </div>
      ),
      onClick: () => handleSort('platform'),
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
            className="platforms-table-sort-icon"
          />
        </>
      ),
      onClick: () => handleSort('balance'),
    },
    {
      key: 'accounts',
      label: 'Аккаунтов',
      sortable: true,
      sortKey: 'accounts',
      renderHeader: () => (
        <>
          Аккаунтов
          <img 
            src={SortIcon} 
            alt="" 
            className="platforms-table-sort-icon"
          />
        </>
      ),
      onClick: () => handleSort('accounts'),
    },
    {
      key: 'avgCpc',
      label: 'AVG CPC',
      sortable: true,
      sortKey: 'avgCpc',
      renderHeader: () => (
        <>
          AVG CPC
          <img 
            src={SortIcon} 
            alt="" 
            className="platforms-table-sort-icon"
          />
        </>
      ),
      onClick: () => handleSort('avgCpc'),
    },
    {
      key: 'avgCpa',
      label: 'AVG CPA',
      sortable: true,
      sortKey: 'avgCpa',
      renderHeader: () => (
        <>
          AVG CPA
          <img 
            src={SortIcon} 
            alt="" 
            className="platforms-table-sort-icon"
          />
        </>
      ),
      onClick: () => handleSort('avgCpa'),
    },
  ];

  return (
    <div className="platforms-table-container">
      <h3 className="platforms-table-title">Рекламные площадки</h3>
      <Table
        className="platforms-table"
        wrapperClassName="platforms-table-wrapper"
        columns={columns}
        sortField={sortField || undefined}
        sortDirection={sortDirection}
        headerStyle={{
          background: '#f5f5f5',
        }}
        headerCellStyle={{
          padding: '12px',
          fontSize: '14px',
          fontWeight: 600,
          color: '#666',
          borderBottom: '2px solid #e0e0e0',
        }}
        bodyCellStyle={{
          padding: '16px 12px',
          fontSize: '14px',
          color: '#333',
          borderBottom: '1px solid #e0e0e0',
        }}
      >
        <tbody>
          {sortedPlatformStats.map((stat) => (
            <tr key={stat.platform.id}>
              <td>
                <div className="platforms-table-platform-container">
                  <CustomCheckbox
                    checked={selectedPlatforms.has(stat.platform.id)}
                    onChange={() => handleSelectPlatform(stat.platform.id)}
                    onClick={(e) => e.stopPropagation()}
                  />
                  <div className="platforms-table-platform">
                    <span
                      className="platforms-table-platform-icon"
                      style={{ backgroundColor: stat.platform.color }}
                    >
                      {getPlatformInitial(stat.platform.name)}
                    </span>
                    <span className="platforms-table-platform-name">
                      {stat.platform.name}
                    </span>
                  </div>
                </div>
              </td>
              <td>{formatCurrency(stat.balance)}</td>
              <td>{stat.accounts}</td>
              <td>${stat.avgCpc.toFixed(2)}</td>
              <td>${stat.avgCpa.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
};

export default PlatformsTable;

