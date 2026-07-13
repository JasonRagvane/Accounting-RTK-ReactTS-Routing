import type { UserRegister, UserUpdate } from "../../utils/types";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { BASE_URL, createToken } from "../../utils/constants";
import type { RootState } from "../../app/store";

export const registerUser = createAsyncThunk(
  "user/register",
  async (user: UserRegister) => {
    const response = await fetch(`${BASE_URL}/account/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(user),
    });
    if (response.status === 409) {
      throw new Error(`User with this login ${user.login} already exists`);
    }
    if (!response.ok) {
      throw new Error(
        `Failed to register user: ${response.status} ${response.statusText}`,
      );
    }
    const data = await response.json();
    const token = createToken(user.login, user.password);
    return {
      token,
      user: data,
    };
  },
);

export const fetchUser = createAsyncThunk(
  "user/fetch",
  async (token: string) => {
    const response = await fetch(`${BASE_URL}/account/login`, {
      method: "POST",
      headers: {
        Authorization: token,
      },
    });
    if (response.status === 401) {
      throw new Error("Invalid credentials.");
    }
    if (!response.ok) {
      throw new Error(`Something went wrong`);
    }
    const user = await response.json();
    return { user, token };
  },
);

export const updateUser = createAsyncThunk<
  UserUpdate,
  UserUpdate,
  { state: RootState }
>("user/update", async (user, { getState }) => {
  const response = await fetch(
    `${BASE_URL}/account/user/${getState().user.login}`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: getState().token,
      },
      body: JSON.stringify(user),
    },
  );
  if (response.status === 401) {
    throw new Error("Invalid credentials.");
  }
  if (!response.ok) {
    throw new Error(`Something went wrong`);
  }
  const data = await response.json();
  return { firstName: data.firstName, lastName: data.lastName };
});

export const changePassword = createAsyncThunk<
  string,
  string,
  { state: RootState }
>("user/password", async (newPassword: string, { getState }) => {
  const response = await fetch(
    `${BASE_URL}/account/user/${getState().user.login}/password`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: getState().token,
      },
      body: JSON.stringify({ newPassword }),
    },
  );
  if (response.status === 401) {
    throw new Error("Invalid credentials.");
  }
  if (!response.ok) {
    throw new Error(`Something went wrong`);
  }
  return createToken(getState().user.login, newPassword);
});
