import { useState } from "react";
import { useAppDispatch } from "../../app/hooks";
import { createToken } from "../../utils/constants";
import { fetchUser } from "../../fetures/api/accountingApi";

const SignIn = () => {
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useAppDispatch();

  const handleClickSignIn = (): void => {
    if (login.trim() && password.trim()) {
      dispatch(fetchUser(createToken(login, password)));
    }
  };

  const handleClickClear = (): void => {
    setLogin("");
    setPassword("");
  };

  return (
    <>
      <label>
        Login:
        <input
          type="text"
          value={login}
          onChange={(e) => setLogin(e.target.value)}
          placeholder="Username"
        />
      </label>
      <label>
        Password:
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
        />
      </label>
      <button onClick={handleClickSignIn}>Sign In</button>
      <button onClick={handleClickClear}>Clear</button>
    </>
  );
};

export default SignIn;
