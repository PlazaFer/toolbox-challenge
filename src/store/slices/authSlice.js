import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getToken, saveToken, removeToken } from '../../utils/storage';
import { setAuthToken } from '../../api/client';

export const loadStoredToken = createAsyncThunk(
  'auth/loadStoredToken',
  async () => {
    const token = await getToken();
    if (token) {
      setAuthToken(token);
      return { token };
    }
    throw new Error('No token found');
  }
);

export const saveAuthToken = createAsyncThunk(
  'auth/saveAuthToken',
  async (token) => {
    await saveToken(token);
    setAuthToken(token);
    return { token };
  }
);

export const logout = createAsyncThunk(
  'auth/logout',
  async () => {
    await removeToken();
    setAuthToken(null);
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    token: null,
    isInitialized: false,
  },
  reducers: {
    setToken: (state, action) => {
      state.token = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadStoredToken.fulfilled, (state, action) => {
        state.token = action.payload.token;
        state.isInitialized = true;
      })
      .addCase(loadStoredToken.rejected, (state) => {
        state.isInitialized = true;
      })
      .addCase(saveAuthToken.fulfilled, (state, action) => {
        state.token = action.payload.token;
      })
      .addCase(logout.fulfilled, (state) => {
        state.token = null;
      });
  },
});

export const { setToken } = authSlice.actions;
export default authSlice.reducer;
