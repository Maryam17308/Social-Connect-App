import { configureStore, combineReducers } from '@reduxjs/toolkit';
import { persistStore, persistReducer } from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';
import userReducer from './userSlice';

// 1. Reducers ko combine karein (Professional apps mein isi tarah hota hai)
const rootReducer = combineReducers({
  user: userReducer,
});

// 2. Persist Configuration banayein
const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  // whitelist ka matlab hai ke sirf 'user' wala data save ho
  whitelist: ['user'], 
};

// 3. Persisted Reducer banayein
const persistedReducer = persistReducer(persistConfig, rootReducer);

// 4. Store configure karein
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, // redux-persist ke liye ye zaroori hai
    }),
});

// 5. Persistor export karein jo App.tsx mein use hoga
export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;