import { configureStore } from '@reduxjs/toolkit';
import { productsApi } from './api/productsApi';

export const store = configureStore({
  reducer: {
    // Подключаем API-редьюсер, сгенерированный RTK Query
    [productsApi.reducerPath]: productsApi.reducer,
    // Здесь могут быть другие слайсы (например, для локальной сортировки или UI-состояния)
  },
  // Добавляем middleware для RTK Query
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(productsApi.middleware),
});

// Типы для хуков
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;