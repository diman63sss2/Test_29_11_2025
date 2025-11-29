import { createSlice, PayloadAction, createAsyncThunk } from '@reduxjs/toolkit';
import type { Offer, SortField, SortDirection, MockData } from '../../types';
import mockDataJson from '../../mock-data.json';

const mockData = mockDataJson as MockData;

const fetchOffers = createAsyncThunk(
  'offers/fetchOffers',
  async (_, { rejectWithValue }) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Имитация возможной ошибки (можно раскомментировать для тестирования)
       if (Math.random() > 0.8) {
         throw new Error('Ошибка загрузки данных');
       }
      
      return mockData.offers as Offer[];
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Неизвестная ошибка');
    }
  }
);

interface OffersState {
  offers: Offer[];
  allOffers: Offer[];
  selectedOffers: string[];
  loading: boolean;
  error: string | null;
  sortField: SortField | null;
  sortDirection: SortDirection;
  expandedOffer: string | null;
  filters: {
    status: string; // 'all' | 'active' | 'stopped' | 'paused'
    platform: string; // 'all' | 'google' | 'yandex' | 'vk' | 'telegram' | 'tiktok' | 'avito'
    date: string; // 'today' | 'week' | 'month' | 'quarter' | 'year' | 'custom' | ''
  };
}

const initialState: OffersState = {
  offers: [],
  allOffers: [],
  selectedOffers: [],
  loading: false,
  error: null,
  sortField: null,
  sortDirection: 'asc',
  expandedOffer: null,
  filters: {
    status: 'all',
    platform: 'all',
    date: '',
  },
};

const offersSlice = createSlice({
  name: 'offers',
  initialState,
  reducers: {
    setSort: (state, action: PayloadAction<{ field: SortField; direction: SortDirection }>) => {
      state.sortField = action.payload.field;
      state.sortDirection = action.payload.direction;
      
      let filteredOffers = [...state.allOffers];
      
      if (state.filters.status !== 'all') {
        filteredOffers = filteredOffers.filter(offer => offer.status === state.filters.status);
      }
      
      if (state.filters.platform !== 'all') {
        filteredOffers = filteredOffers.filter(offer => 
          offer.platforms.some(platform => {
            const platformId = platform.id.toLowerCase();
            const filterPlatform = state.filters.platform.toLowerCase();
            return platformId === filterPlatform || 
                   platform.name.toLowerCase().includes(filterPlatform);
          })
        );
      }
      
      if (state.filters.date) {
        const now = new Date();
        let startDate: Date;
        
        switch (state.filters.date) {
          case 'today':
            startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
            break;
          case 'week':
            startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
            break;
          case 'month':
            startDate = new Date(now.getFullYear(), now.getMonth(), 1);
            break;
          case 'quarter':
            const quarter = Math.floor(now.getMonth() / 3);
            startDate = new Date(now.getFullYear(), quarter * 3, 1);
            break;
          case 'year':
            startDate = new Date(now.getFullYear(), 0, 1);
            break;
          default:
            startDate = new Date(0);
        }
        
        if (state.filters.date !== 'custom') {
          filteredOffers = filteredOffers.filter(offer => {
            const offerDate = new Date(offer.launchDate);
            return offerDate >= startDate;
          });
        }
      }
      
      const { field, direction } = action.payload;
      filteredOffers.sort((a, b) => {
        let aValue: string | number;
        let bValue: string | number;

        switch (field) {
          case 'name':
            aValue = a.name.toLowerCase();
            bValue = b.name.toLowerCase();
            break;
          case 'launchDate':
            aValue = new Date(a.launchDate).getTime();
            bValue = new Date(b.launchDate).getTime();
            break;
          case 'balance':
            aValue = a.balance;
            bValue = b.balance;
            break;
          case 'spent':
            aValue = a.spent;
            bValue = b.spent;
            break;
          case 'status':
            aValue = a.status;
            bValue = b.status;
            break;
          default:
            return 0;
        }

        if (aValue < bValue) return direction === 'asc' ? -1 : 1;
        if (aValue > bValue) return direction === 'asc' ? 1 : -1;
        return 0;
      });
      
      state.offers = filteredOffers;
    },
    toggleOfferSelection: (state, action: PayloadAction<string>) => {
      const index = state.selectedOffers.indexOf(action.payload);
      if (index === -1) {
        state.selectedOffers.push(action.payload);
      } else {
        state.selectedOffers.splice(index, 1);
      }
    },
    selectAllOffers: (state) => {
      if (state.selectedOffers.length === state.offers.length) {
        state.selectedOffers = [];
      } else {
        state.selectedOffers = state.offers.map(offer => offer.id);
      }
    },
    toggleOfferExpansion: (state, action: PayloadAction<string>) => {
      if (state.expandedOffer === action.payload) {
        state.expandedOffer = null;
      } else {
        state.expandedOffer = action.payload;
      }
    },
    setFilter: (state, action: PayloadAction<{ type: 'status' | 'platform' | 'date'; value: string }>) => {
      state.filters[action.payload.type] = action.payload.value;
      
      state.selectedOffers = [];
      
      let filteredOffers = [...state.allOffers];
      
      if (state.filters.status !== 'all') {
        filteredOffers = filteredOffers.filter(offer => offer.status === state.filters.status);
      }
      
      if (state.filters.platform !== 'all') {
        filteredOffers = filteredOffers.filter(offer => 
          offer.platforms.some(platform => {
            const platformId = platform.id.toLowerCase();
            const filterPlatform = state.filters.platform.toLowerCase();
            return platformId === filterPlatform || 
                   platform.name.toLowerCase().includes(filterPlatform);
          })
        );
      }
      
      if (state.filters.date) {
        const now = new Date();
        let startDate: Date;
        
        switch (state.filters.date) {
          case 'today':
            startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
            break;
          case 'week':
            startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
            break;
          case 'month':
            startDate = new Date(now.getFullYear(), now.getMonth(), 1);
            break;
          case 'quarter':
            const quarter = Math.floor(now.getMonth() / 3);
            startDate = new Date(now.getFullYear(), quarter * 3, 1);
            break;
          case 'year':
            startDate = new Date(now.getFullYear(), 0, 1);
            break;
          default:
            startDate = new Date(0);
        }
        
        if (state.filters.date !== 'custom') {
          filteredOffers = filteredOffers.filter(offer => {
            const offerDate = new Date(offer.launchDate);
            return offerDate >= startDate;
          });
        }
      }
      
      if (state.sortField) {
        filteredOffers.sort((a, b) => {
          let aValue: string | number;
          let bValue: string | number;

          switch (state.sortField) {
            case 'name':
              aValue = a.name.toLowerCase();
              bValue = b.name.toLowerCase();
              break;
            case 'launchDate':
              aValue = new Date(a.launchDate).getTime();
              bValue = new Date(b.launchDate).getTime();
              break;
            case 'balance':
              aValue = a.balance;
              bValue = b.balance;
              break;
            case 'spent':
              aValue = a.spent;
              bValue = b.spent;
              break;
            case 'status':
              aValue = a.status;
              bValue = b.status;
              break;
            default:
              return 0;
          }

          if (aValue < bValue) return state.sortDirection === 'asc' ? -1 : 1;
          if (aValue > bValue) return state.sortDirection === 'asc' ? 1 : -1;
          return 0;
        });
      }
      
      state.offers = filteredOffers;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchOffers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOffers.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.allOffers = action.payload;
        
        let filteredOffers = [...action.payload];
        
        const loadedOfferIds = new Set(action.payload.map(offer => offer.id));
        state.selectedOffers = state.selectedOffers.filter(id => loadedOfferIds.has(id));
        
        if (state.filters.status !== 'all') {
          filteredOffers = filteredOffers.filter(offer => offer.status === state.filters.status);
        }
        
        if (state.filters.platform !== 'all') {
          filteredOffers = filteredOffers.filter(offer => 
            offer.platforms.some(platform => {
              const platformId = platform.id.toLowerCase();
              const filterPlatform = state.filters.platform.toLowerCase();
              return platformId === filterPlatform || 
                     platform.name.toLowerCase().includes(filterPlatform);
            })
          );
        }
        
        if (state.filters.date) {
          const now = new Date();
          let startDate: Date;
          
          switch (state.filters.date) {
            case 'today':
              startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
              break;
            case 'week':
              startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
              break;
            case 'month':
              startDate = new Date(now.getFullYear(), now.getMonth(), 1);
              break;
            case 'quarter':
              const quarter = Math.floor(now.getMonth() / 3);
              startDate = new Date(now.getFullYear(), quarter * 3, 1);
              break;
            case 'year':
              startDate = new Date(now.getFullYear(), 0, 1);
              break;
            default:
              startDate = new Date(0);
          }
          
          if (state.filters.date !== 'custom') {
            filteredOffers = filteredOffers.filter(offer => {
              const offerDate = new Date(offer.launchDate);
              return offerDate >= startDate;
            });
          }
        }
        
        if (state.sortField) {
          filteredOffers.sort((a, b) => {
            let aValue: string | number;
            let bValue: string | number;

            switch (state.sortField) {
              case 'name':
                aValue = a.name.toLowerCase();
                bValue = b.name.toLowerCase();
                break;
              case 'launchDate':
                aValue = new Date(a.launchDate).getTime();
                bValue = new Date(b.launchDate).getTime();
                break;
              case 'balance':
                aValue = a.balance;
                bValue = b.balance;
                break;
              case 'spent':
                aValue = a.spent;
                bValue = b.spent;
                break;
              case 'status':
                aValue = a.status;
                bValue = b.status;
                break;
              default:
                return 0;
            }

            if (aValue < bValue) return state.sortDirection === 'asc' ? -1 : 1;
            if (aValue > bValue) return state.sortDirection === 'asc' ? 1 : -1;
            return 0;
          });
        }
        
        state.offers = filteredOffers;
      })
      .addCase(fetchOffers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string || 'Ошибка загрузки данных';
      });
  },
});

export const { setSort, toggleOfferSelection, selectAllOffers, toggleOfferExpansion, setFilter } = offersSlice.actions;
export { fetchOffers };
export default offersSlice.reducer;

