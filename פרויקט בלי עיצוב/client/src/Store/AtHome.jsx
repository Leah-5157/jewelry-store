import { createSlice } from "@reduxjs/toolkit"
const initVal = {
    AtHome: false
}
const AtHomeSlice = createSlice({
    name: "AtHome",
    initialState: initVal,
    reducers: {
        change: (state, action) => {
            state.AtHome = action.payload.Mode
        },

    }
})
export const { change } = AtHomeSlice.actions
export default AtHomeSlice.reducer


