import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

interface FormData {
  name: string;
  email: string;
  message: string;
}

interface FormState {
  status: 'idle' | 'loading' | 'success' | 'error';
  error: string | null;
}

const initialState: FormState = {
  status: 'idle',
  error: null,
};

export const submitContactForm = createAsyncThunk(
  'form/submit',
  async (data: FormData, { rejectWithValue }) => {
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        body: JSON.stringify(data),
        headers: { 'Content-Type': 'application/json' },
      });
      if (!response.ok) throw new Error('Submission failed');
      return await response.json();
    } catch (err: unknown) {
      if (err instanceof Error) {
        return rejectWithValue(err.message);
      }
      return rejectWithValue('An unknown error occurred');
    }
  }
);

const formSlice = createSlice({
  name: 'form',
  initialState,
  reducers: {
    resetForm(state) {
      state.status = 'idle';
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(submitContactForm.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(submitContactForm.fulfilled, (state) => {
        state.status = 'success';
      })
      .addCase(submitContactForm.rejected, (state, action) => {
        state.status = 'error';
        state.error = action.payload as string;
      });
  },
});

export const { resetForm } = formSlice.actions;
export default formSlice.reducer;
