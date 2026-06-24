import { Navigate } from "react-router-dom";
import { useStore } from "../store/useStore";

function ProtectedRoute({ children }) {
  const user = useStore((state) => state.user);

  if (!user.name) {
    return <Navigate to="/" />;
  }

  return children;
}

export default ProtectedRoute;