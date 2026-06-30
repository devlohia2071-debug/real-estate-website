import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  userProfile: null,
  favorites: [],
  inquiries: [],
  isLoading: false,
  error: null
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUserProfile: (state, action) => { state.userProfile = action.payload; },
    setFavorites: (state, action) => { state.favorites = action.payload; },
    addFavorite: (state, action) => { state.favorites.push(action.payload); },
    removeFavorite: (state, action) => { state.favorites = state.favorites.filter(fav => fav !== action.payload); },
    setInquiries: (state, action) => { state.inquiries = action.payload; },
    setLoading: (state, action) => { state.isLoading = action.payload; },
    setError: (state, action) => { state.error = action.payload; }
  }
});

export const { setUserProfile, setFavorites, addFavorite, removeFavorite, setInquiries, setLoading, setError } = userSlice.actions;
export default userSlice.reducer;
