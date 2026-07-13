import { useAppSelector } from "../../app/hooks";
const ProfileData = () => {
  const { firstName, lastName, roles, login } = useAppSelector(
    (state) => state.user,
  );

  return (
    <>
      <p>First Name: {firstName}</p>
      <p>Last Name: {lastName}</p>
      <p>Login: {login}</p>
      <ul>
        {roles.map((role, index) => (
          <li key={index}>{role}</li>
        ))}
      </ul>
    </>
  );
};

export default ProfileData;
