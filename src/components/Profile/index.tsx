import { useAppDispatch } from "../../app/hooks";
import { clearToken } from "../../fetures/token/tokenSlice";
import { clearUser } from "../../fetures/user/userSlice";
import ProfileData from "./ProfileData";
import UpdateUser from "./UpdateUser";

const Profile = () => {
  const dispatch = useAppDispatch();
  const handleClickLogout = (): void => {
    dispatch(clearToken(), clearUser());
  };

  return (
    <div>
      <ProfileData />
      <button onClick={handleClickLogout}>Logout</button>
      <UpdateUser />
    </div>
  );
};

export default Profile;
