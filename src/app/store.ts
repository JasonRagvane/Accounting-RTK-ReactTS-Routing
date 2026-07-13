import { configureStore } from "@reduxjs/toolkit";
import user from "../fetures/user/userSlice.ts";
import token from "../fetures/token/tokenSlice.ts";
export const store = configureStore({
  reducer: {
    user,
    token,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
