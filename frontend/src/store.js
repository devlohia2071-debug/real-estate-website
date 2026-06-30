import { configureStore } from '@reduxjs/toolkit';
import authReducer from './features/authSlice';
import propertyReducer from './features/propertySlice';
import userReducer from './features/userSlice';

const store = configureStore({
  reducer: {
    auth: authReducer,
    property: propertyReducer,
    user: userReducer
  }
});

export default store;
