import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ allowedRoles }) => {
    const { user, isAuthenticated, authLoading } = useAuth();
   
    if (authLoading) {
        return <div className="p-6">Checking authentication...</div>;
    }

    if (!isAuthenticated) {
        return <Navigate to="/" replace />;
    }

   
    if (allowedRoles && !allowedRoles.includes(user?.role)) {
        return <Navigate to="/dashboard" replace />;
    }

    return <Outlet />;
};

export default ProtectedRoute;