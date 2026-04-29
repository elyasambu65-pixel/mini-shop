import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';


//──────────────Fetch cart from DB on login / page load ──────────────
export const fetchCart = createAsyncThunk(
  'cart/fetchCart',
  async (userId,{rejectWithValue}) => {
    try {
      const response = await axios.post(`http://localhost:3001/api/cart/getCart/${userId}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data.message);
    }
  }
);

//─────────────── Add item to cart (POST) ──────────────────────────────
export const addToCart = createAsyncThunk(
  'cart/addToCart',
  async ({userId, product},{rejectWithValue}) => {
    
    try {
      const response = await axios.post('http://localhost:3001/api/cart/addToCart', {
        userId,
        productId:product.product_id,
        name:product.name,
        price:product.price,
      });

      console.log(response);
      
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data.message);
    }
  }
);

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],
    isLoading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      //────────────── addToCart lifecycle ──────────────────────────
      .addCase(addToCart.pending, (state,action) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(addToCart.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items.push(action.payload);
        state.error = null;
      })
      .addCase(addToCart.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      //────────────── fetchCart lifecycle ──────────────────────────
      .addCase(fetchCart.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload;
      })
      .addCase(fetchCart.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export default cartSlice.reducer;