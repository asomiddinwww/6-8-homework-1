import { createSlice } from "@reduxjs/toolkit";

export const countSlice = createSlice({
  name: "count",

  initialState: {
    count: 0,
  },

  reducers: {
    incrment : (state, action) => {
        state.count += 1
    },
    decrement : (state, action) => {
        state.count -= 1
    },
    increment2 : (state, action) => {
        state.count += 2
    }
  },
});


export const {incrment, decrement, increment2} = countSlice.actions

export default countSlice.reducer
