import { configureStore } from '@reduxjs/toolkit'
import lessonReducer from '../slices/lessonSlice'
import lessonItemsReducer from '../slices/lessonItemsSlice'
import soundsMiddleware from '../middlewares/soundsMiddleware'
import loggerMiddleware from '../middlewares/loggerMiddleware'
import sagaMiddleware from '../middlewares/sagaMiddleware'
import rootSaga from '../sagas'

const middlewares = [sagaMiddleware, soundsMiddleware, loggerMiddleware]

// Configure store
export const store = configureStore({
  reducer: {
    lesson: lessonReducer,
    lessonItems: lessonItemsReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ thunk: false }).concat(middlewares),
})

// Run sagas
sagaMiddleware.run(rootSaga)

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
