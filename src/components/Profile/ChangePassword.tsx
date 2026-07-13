import { useState } from "react";
import { useAppDispatch } from "../../app/hooks";
import { changePassword } from "../../fetures/api/accountingApi";

interface props {
  close: () => void;
}

const ChangePassword = ({ close }: props) => {
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const dispatch = useAppDispatch();

  const handleClickSave = () => {
    if (
      newPassword === confirmPassword &&
      newPassword !== "" &&
      newPassword !== oldPassword
    ) {
      dispatch(changePassword(newPassword));
    } else {
      alert("New password and confirm password do not match.");
    }
    close();
  };

  const handleClickClear = () => {
    setOldPassword("");
    setNewPassword("");
    setConfirmPassword("");
  };

  return (
    <div>
      <label>
        Old Password:
        <input
          type="password"
          value={oldPassword}
          onChange={(e) => setOldPassword(e.target.value)}
        />
      </label>
      <label>
        New Password:
        <input
          type="password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
        />
      </label>
      <label>
        Confirm Password:
        <input
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />
      </label>
      <button onClick={handleClickSave}>Save and Close</button>
      <button onClick={close}>Close without Saving</button>
      <button onClick={handleClickClear}>Clear</button>
    </div>
  );
};

export default ChangePassword;
