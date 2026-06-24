import { useStore } from "../store/useStore";

function UserProfile() {
  const user = useStore((state) => state.user);

  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "15px",
        margin: "10px",
      }}
    >
      <h2>User Profile</h2>

      <p>Name: {user.name}</p>
      <p>Username: {user.username}</p>
      <p>Email: {user.email}</p>
      <p>Mobile: {user.mobile}</p>
    </div>
  );
}

export default UserProfile;