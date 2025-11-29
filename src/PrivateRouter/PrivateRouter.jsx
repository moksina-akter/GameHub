import { Navigate } from "react-router";
import { useAuth } from "../contexts/AuthProvider";

const PrivateRouter = ({ children }) => {
  const { user } = useAuth();

  if (user === undefined) return <div>Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;
  return children;
};

export default PrivateRouter;
