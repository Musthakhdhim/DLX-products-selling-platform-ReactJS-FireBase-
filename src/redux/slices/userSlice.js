import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
    name: "user",
    initialState: {
        user: null,
        loading: true
    },
    reducers: {
        setUser(state, action) {
            state.user = action.payload
            state.loading = false
        },

        logout(state) {
            state.user = null
            state.loading = false
        }
    }
})

export const { setUser, logout } = userSlice.actions

export default userSlice.reducer