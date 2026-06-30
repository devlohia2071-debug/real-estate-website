import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  properties: [],
  selectedProperty: null,
  isLoading: false,
  error: null,
  filters: { city: '', type: '', listingType: '', minPrice: 0, maxPrice: 0, bedrooms: 0 }
};

const propertySlice = createSlice({
  name: 'property',
  initialState,
  reducers: {
    setProperties: (state, action) => { state.properties = action.payload; },
    setSelectedProperty: (state, action) => { state.selectedProperty = action.payload; },
    setFilters: (state, action) => { state.filters = { ...state.filters, ...action.payload }; },
    setLoading: (state, action) => { state.isLoading = action.payload; },
    setError: (state, action) => { state.error = action.payload; }
  }
});

export const { setProperties, setSelectedProperty, setFilters, setLoading, setError } = propertySlice.actions;
export default propertySlice.reducer;
