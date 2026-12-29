import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

function ProtectedRoute({ children, allowedRoles }) {

    const { user, token } = useSelector((state) => state.auth);

    // Login nahi hai toh Login page par bhejo
    if (!token || !user) {
        return <Navigate to="/login" replace />;
    }

    // Role permission check
    if (allowedRoles && !allowedRoles.includes(user.role)) {
        return <Navigate to="/" replace />;
    }

    return children;
}

export default ProtectedRoute;