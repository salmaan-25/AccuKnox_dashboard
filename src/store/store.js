import { combineReducers, configureStore } from '@reduxjs/toolkit';
import {
  FLUSH,
  PAUSE,
  PERSIST,
  persistReducer,
  persistStore,
  PURGE,
  REGISTER,
  REHYDRATE,
} from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import dashboardReducer from './slices/dashboardSlice';

const rootReducer = combineReducers({
  dashboard: dashboardReducer,
});

const persistConfig = {
  key: 'cnapp-dashboard-v2',
  storage,
  whitelist: ['dashboard'],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export function createAppStore(preloadedState) {
  return configureStore({
    reducer: persistedReducer,
    preloadedState,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        serializableCheck: {
          ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
        },
      }),
  });
}

export const store = createAppStore();
export const persistor = persistStore(store);
