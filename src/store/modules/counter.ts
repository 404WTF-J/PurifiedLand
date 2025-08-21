import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
    name: 'counter',
    initialState: {
      count:100,
      name:'张三'  
    },
    reducers: {
        
    }
})
export default counterSlice.reducer;