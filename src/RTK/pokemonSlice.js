import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

export const fetchPokemons = createAsyncThunk('pokemon/fetchPokemons', async () => {
  const res = await axios.get('https://pokeapi.co/api/v2/pokemon?limit=151')
  return res.data.results
})

const pokemonSlice = createSlice({
  name: 'pokemon',
  initialState: { list: [], loading: false },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPokemons.pending, (state) => { state.loading = true })
      .addCase(fetchPokemons.fulfilled, (state, action) => { state.list = action.payload; state.loading = false })
      .addCase(fetchPokemons.rejected, (state) => { state.loading = false })
  }
})

export default pokemonSlice.reducer
