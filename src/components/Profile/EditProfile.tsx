import { useState } from "react";
import { useAppDispatch } from "../../app/hooks";
import { updateUser } from "../../fetures/api/accountingApi";

interface props {
  close: () => void;
}
const EditProfile = ({ close }: props) => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const dispatch = useAppDispatch();

  const handleclickSave = () => {
    dispatch(updateUser({ firstName, lastName }));
  };

  const handleClear = () => {
    setFirstName("");
    setLastName("");
  };

  return (
    <div>
      <label>
        First Name:
        <input
          type="text"
          placeholder="First Name"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
        />
      </label>
      <label>
        Last Name:
        <input
          type="text"
          placeholder="Last Name"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
        />
      </label>
      <button onClick={handleclickSave}>Save and Close</button>
      <button onClick={close}>Close without Saving</button>
      <button onClick={handleClear}>Clear</button>
    </div>
  );
};

export default EditProfile;
