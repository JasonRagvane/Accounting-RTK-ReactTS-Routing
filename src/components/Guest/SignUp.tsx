import { useState } from "react";
import { useAppDispatch } from "../../app/hooks";
import { registerUser } from "../../fetures/api/accountingApi";

const SignUp = () => {
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const dispatch = useAppDispatch();

  const handleClickSignUp = (): void => {
    if (login && password && firstName && lastName) {
      dispatch(registerUser({ login, password, firstName, lastName }));
    }
  };

  const handleClickClear = (): void => {
    setLogin("");
    setPassword("");
    setFirstName("");
    setLastName("");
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
      <label>
        First Name:
        <input
          type="text"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          placeholder="First Name"
        />
      </label>
      <label>
        Last Name:
        <input
          type="text"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          placeholder="Last Name"
        />
      </label>
      <button onClick={handleClickSignUp}>Sign Up</button>
      <button onClick={handleClickClear}>Clear</button>
    </>
  );
};

export default SignUp;
