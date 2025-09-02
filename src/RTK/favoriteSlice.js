import { createSlice } from '@reduxjs/toolkit'

const favoriteSlice = createSlice({
  name: 'favorite',
  initialState: { list: [] },
  reducers: {
    addToFavorite: (state, action) => {
      if (!state.list.includes(action.payload)) state.list.push(action.payload)
    },
    removeFromFavorite: (state, action) => {
      state.list = state.list.filter(id => id !== action.payload)
    }
  }
})

export const { addToFavorite, removeFromFavorite } = favoriteSlice.actions
export default favoriteSlice.reducer
