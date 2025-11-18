import { createSlice } from "@reduxjs/toolkit";
import { getData, setData, signInAnonymousUser } from "./toDoThunk";

const initialState = {
  todos: [],
  loading: false,
  error: null,
  uid: null,
};

const toDoSlice = createSlice({
  name: "todo",
  initialState,
  reducers: {}, 
  extraReducers: (builder) => {
    builder
      .addCase(signInAnonymousUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(signInAnonymousUser.fulfilled, (state, action) => {
        state.loading = false;
        state.uid = action.payload; 
      })
      .addCase(signInAnonymousUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      .addCase(setData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(setData.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload) {
          state.todos.push(action.payload);
        }
      })
      .addCase(setData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      .addCase(getData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getData.fulfilled, (state, action) => {
        state.loading = false;
        state.todos = action.payload;
      })
      .addCase(getData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default toDoSlice.reducer;
